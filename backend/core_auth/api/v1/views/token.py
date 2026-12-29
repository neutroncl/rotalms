from drf_spectacular.utils import OpenApiResponse, extend_schema, inline_serializer
from rest_framework import serializers, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenRefreshView


class DecoratedTokenRefreshView(TokenRefreshView):
    """
    Custom wrapper around SimpleJWT's TokenRefreshView
    purely to add Swagger/OpenAPI tags via drf-spectacular.
    """
    @extend_schema(
        tags=['Auth', 'Token'],
        summary="Refresh JWT Token",
        description="Takes a refresh type JSON web token and returns a new access type JSON web token."
    )
    def post(self, request, *args, **kwargs):
        return super().post(request, *args, **kwargs)


@extend_schema(
    tags=['Auth', 'Token'],
    summary="Logout (revoke refresh token)",
    description=(
        "Blacklists the supplied refresh token so it can no longer be exchanged "
        "for access tokens. Possession of the refresh token is the credential, "
        "so no access token is required."
    ),
    request=inline_serializer(
        name="LogoutRequest",
        fields={"refresh": serializers.CharField()},
    ),
    responses={
        205: OpenApiResponse(description="Refresh token revoked."),
        400: OpenApiResponse(description="Missing, invalid, or already revoked token."),
    },
)
class LogoutView(APIView):
    permission_classes = [AllowAny]
    # The refresh token in the body is the credential; ignore any stale
    # Authorization header rather than letting JWTAuthentication reject it.
    authentication_classes = []

    def post(self, request, *args, **kwargs):
        raw_token = request.data.get('refresh')
        if not raw_token:
            return Response(
                {"detail": "Refresh token is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            RefreshToken(raw_token).blacklist()
        except TokenError:
            return Response(
                {"detail": "Invalid or expired token."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {"detail": "Logged out successfully."},
            status=status.HTTP_205_RESET_CONTENT,
        )
