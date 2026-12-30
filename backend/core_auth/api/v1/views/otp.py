from django.conf import settings
from django.contrib.auth import get_user_model
from django.db import transaction
from django.utils import timezone
from django.utils.crypto import constant_time_compare
from rest_framework import status, views
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.throttling import AnonRateThrottle

from drf_spectacular.utils import (
    extend_schema,
    extend_schema_view,
    OpenApiResponse,
    OpenApiExample,
    inline_serializer,
)
from rest_framework import serializers

from core_auth.models.otp import OTP
from core_auth.api.v1.serializers.otp import OTPRequestSerializer, OTPVerifySerializer
from core_auth.api.v1.serializers.token import ProgressiveTokenSerializer
from core_auth.utils import send_otp_email

User = get_user_model()


class OTPRequestThrottle(AnonRateThrottle):
    rate = '5/min'


class OTPVerifyThrottle(AnonRateThrottle):
    # Looser than request (typos happen) but still blocks brute-forcing the 6-digit code
    rate = '10/min'


@extend_schema_view(
    post=extend_schema(
        tags=['Auth'],
        summary="Request a 6-digit OTP code",
        description=(
                "Sends a short-lived 6-digit OTP code to the provided email address via background worker. "
                "If `settings.DEBUG` and `settings.EMAIL_SANDBOX` are enabled, the code is also returned "
                "in the response body as `_debug_otp`."
        ),
        request=OTPRequestSerializer,
        responses={
            200: OpenApiResponse(
                response=inline_serializer(
                    name="OTPRequestResponse",
                    fields={
                        "detail": serializers.CharField(default="OTP sent successfully."),
                        "_debug_otp": serializers.CharField(
                            required=False,
                            help_text="Only present when DEBUG and EMAIL_SANDBOX are True"
                        ),
                    },
                ),
                description="OTP successfully generated and queued for delivery.",
                examples=[
                    OpenApiExample(
                        "Production Response",
                        value={"detail": "OTP sent successfully."},
                    ),
                    OpenApiExample(
                        "Debug Response (DEBUG=True)",
                        value={
                            "detail": "OTP sent successfully.",
                            "_debug_otp": "482910",
                        },
                    ),
                ],
            ),
            400: OpenApiResponse(description="Invalid email format."),
            429: OpenApiResponse(description="Rate limit exceeded (Max 5 requests/min)."),
        },
    )
)
class OTPRequestView(views.APIView):
    permission_classes = [AllowAny]
    throttle_classes = [OTPRequestThrottle]

    def post(self, request, *args, **kwargs):
        serializer = OTPRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data['email']

        response_data = {"detail": "OTP sent successfully."}

        user = User.objects.filter(email__iexact=email).first()
        if user is None:
            user = User.objects.create_user(email=email)

        # Never issue codes for deactivated accounts. Return the same generic
        # response so this endpoint can't be used to probe account state.
        if not user.is_active:
            return Response(response_data, status=status.HTTP_200_OK)

        with transaction.atomic():
            # Invalidate previous unused OTPs
            OTP.objects.filter(user=user, is_used=False).update(is_used=True)
            # Generate new OTP
            otp_instance = OTP.objects.create(user=user)

        # Dispatch the native Django 6.0 background task
        send_otp_email.enqueue(user.email, otp_instance.code)

        # Developer Experience (DX) Handling — only ever expose the code in a
        # debug sandbox, never in production.
        if settings.DEBUG and settings.EMAIL_SANDBOX:
            print(f"\n[DEBUG] OTP for {user.email}: {otp_instance.code}\n")
            response_data["_debug_otp"] = otp_instance.code

        return Response(response_data, status=status.HTTP_200_OK)


@extend_schema_view(
    post=extend_schema(
        tags=['Auth'],
        summary="Verify OTP and exchange for JWT tokens",
        description=(
                "Validates the 6-digit OTP code for a given email. On success, burns the OTP "
                "and issues a SimpleJWT access/refresh token pair. "
                "Also returns `profile_complete: false` if the user must finish onboarding and "
                "`is_admin` so the frontend can pick the admin or student design. "
                "Every failure returns the same generic error; a code is burned after "
                f"{OTP.MAX_ATTEMPTS} failed attempts."
        ),
        request=OTPVerifySerializer,
        responses={
            200: OpenApiResponse(
                response=inline_serializer(
                    name="OTPVerifyResponse",
                    fields={
                        "refresh": serializers.CharField(),
                        "access": serializers.CharField(),
                        "profile_complete": serializers.BooleanField(
                            help_text="If false, frontend must route user to profile onboarding."
                        ),
                        "is_admin": serializers.BooleanField(
                            help_text="True for staff or superuser accounts; selects the admin design."
                        ),
                    },
                ),
                description="Authentication successful. Returns JWT pair, profile status and role flag.",
                examples=[
                    OpenApiExample(
                        "Returning User (Profile Complete)",
                        value={
                            "refresh": "eyJhbGciOiJIUzI1NiIsIn...",
                            "access": "eyJhbGciOiJIUzI1NiIsIn...",
                            "profile_complete": True,
                            "is_admin": False,
                        },
                    ),
                    OpenApiExample(
                        "New User (Needs Onboarding)",
                        value={
                            "refresh": "eyJhbGciOiJIUzI1NiIsIn...",
                            "access": "eyJhbGciOiJIUzI1NiIsIn...",
                            "profile_complete": False,
                            "is_admin": False,
                        },
                    ),
                ],
            ),
            400: OpenApiResponse(
                description="Invalid, used, or expired OTP code.",
                examples=[
                    OpenApiExample(
                        "Invalid Code",
                        value={"detail": "Invalid or expired OTP."},
                    ),
                ],
            ),
            429: OpenApiResponse(description="Rate limit exceeded (Max 10 requests/min)."),
        },
    )
)
class OTPVerifyView(views.APIView):
    permission_classes = [AllowAny]
    throttle_classes = [OTPVerifyThrottle]

    def post(self, request, *args, **kwargs):
        serializer = OTPVerifySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data['email']
        code = serializer.validated_data['code']

        # Single generic response for every failure mode (unknown email,
        # inactive account, wrong code, expired/used code) so responses can't
        # be used as an oracle.
        invalid_response = Response(
            {"detail": "Invalid or expired OTP."},
            status=status.HTTP_400_BAD_REQUEST
        )

        user = User.objects.filter(email__iexact=email).first()
        if user is None or not user.is_active:
            return invalid_response

        now = timezone.now()
        with transaction.atomic():
            # Lock the user's active OTP so concurrent requests can't both
            # consume it or bypass the attempt counter.
            otp_instance = (
                OTP.objects.select_for_update()
                .filter(user=user, is_used=False, expires_at__gt=now)
                .order_by('-created_at', '-pk')
                .first()
            )
            if otp_instance is None or otp_instance.attempts >= OTP.MAX_ATTEMPTS:
                return invalid_response

            if not constant_time_compare(otp_instance.code, code):
                otp_instance.attempts += 1
                update_fields = ['attempts']
                if otp_instance.attempts >= OTP.MAX_ATTEMPTS:
                    # Burn the code once the attempt budget is exhausted.
                    otp_instance.is_used = True
                    update_fields.append('is_used')
                otp_instance.save(update_fields=update_fields)
                return invalid_response

            # Burn the OTP as part of the same atomic transaction
            otp_instance.is_used = True
            otp_instance.save(update_fields=['is_used'])

        # Generate the JWT Pair
        refresh = ProgressiveTokenSerializer.get_token(user)

        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'profile_complete': user.profile_complete,
            'is_admin': user.is_admin,
        }, status=status.HTTP_200_OK)
