from django.contrib.auth import get_user_model
from drf_spectacular.utils import extend_schema, extend_schema_view
from rest_framework import generics
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from core_auth.api.v1.serializers.user import (
    UserProfileResponseSerializer,
    UserProfileSerializer,
    UserProfileUpdateSerializer,
)
from utils.image_optimizer import ImageOptimizer

User = get_user_model()
avatar_optimizer = ImageOptimizer(quality=85)
AVATAR_SIZE = (256, 256)


@extend_schema_view(
    get=extend_schema(
        tags=['Auth', 'Profile'],
        summary="Get Current User Profile",
        responses={200: UserProfileSerializer},
    ),
    patch=extend_schema(
        tags=['Auth', 'Profile'],
        summary="Update Profile Partial (Complete Onboarding)",
        description="Submit first_name, last_name, bio and/or avatar. Returns a fresh JWT pair with updated claims.",
        request=UserProfileUpdateSerializer,
        responses={200: UserProfileResponseSerializer},
    ),
    put=extend_schema(
        tags=['Auth', 'Profile'],
        summary="Update Profile Full",
        description="Replace user profile data. Returns a fresh JWT pair with updated claims.",
        request=UserProfileUpdateSerializer,
        responses={200: UserProfileResponseSerializer},
    ),
)
class UserProfileUpdateView(generics.RetrieveUpdateAPIView):
    """
    Allows a user to retrieve or update their profile.
    This is the only authenticated endpoint accessible without a complete profile.
    """
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_object(self):
        # Always operate on the currently authenticated user
        return self.request.user

    def get_serializer_class(self):
        # Use different serializers for incoming data vs outgoing response
        if self.request.method in ['PUT', 'PATCH']:
            return UserProfileUpdateSerializer
        return UserProfileSerializer

    def perform_update(self, serializer):
        avatar_file = serializer.validated_data.get('avatar')
        if avatar_file is not None:
            serializer.validated_data['avatar'] = avatar_optimizer.process(
                avatar_file, AVATAR_SIZE
            )
        serializer.save()

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()

        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)

        # Return the response using the full response serializer (includes new tokens)
        response_serializer = UserProfileResponseSerializer(
            instance, context={'request': request}
        )
        return Response(response_serializer.data)
