from rest_framework import serializers
from django.contrib.auth import get_user_model
from core_auth.api.v1.serializers.token import ProgressiveTokenSerializer

User = get_user_model()

MAX_AVATAR_BYTES = 5 * 1024 * 1024


class UserProfileUpdateSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(required=False, min_length=2, max_length=150)
    last_name = serializers.CharField(required=False, min_length=2, max_length=150)
    avatar = serializers.ImageField(required=False, allow_null=True)
    bio = serializers.CharField(required=False, allow_blank=True, max_length=500)

    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'avatar', 'bio']

    def validate_avatar(self, value):
        if value is not None and value.size > MAX_AVATAR_BYTES:
            raise serializers.ValidationError("Avatar image must be 5 MB or smaller.")
        return value


class UserProfileSerializer(serializers.ModelSerializer):
    """
    Read-only profile data. Used for GET /me/ so reading a profile never mints
    new credentials.
    """
    avatar = serializers.ImageField(read_only=True)
    bio = serializers.CharField(read_only=True)
    profile_complete = serializers.BooleanField(read_only=True)
    is_admin = serializers.BooleanField(read_only=True)

    class Meta:
        model = User
        fields = [
            'id',
            'email',
            'first_name',
            'last_name',
            'avatar',
            'bio',
            'profile_complete',
            'is_admin',
        ]


class UserProfileResponseSerializer(UserProfileSerializer):
    """
    Formats an update response, including a freshly minted token pair so the
    updated profile_complete claim is reflected in the new tokens.
    """
    refresh = serializers.CharField(read_only=True)
    access = serializers.CharField(read_only=True)

    class Meta(UserProfileSerializer.Meta):
        fields = UserProfileSerializer.Meta.fields + ['refresh', 'access']

    def to_representation(self, instance):
        data = super().to_representation(instance)
        # Mint ONE token pair so the returned access token always
        # belongs to the returned refresh token.
        refresh = ProgressiveTokenSerializer.get_token(instance)
        data['refresh'] = str(refresh)
        data['access'] = str(refresh.access_token)
        return data
