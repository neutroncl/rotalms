from rest_framework import serializers


class OTPRequestSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def validate_email(self, value):
        # Login is case-insensitive; normalizing here prevents duplicate
        # accounts like Foo@x.com vs foo@x.com and keeps lookups consistent.
        return value.strip().lower()


class OTPVerifySerializer(serializers.Serializer):
    email = serializers.EmailField()
    code = serializers.RegexField(r'^\d{6}$', max_length=6, min_length=6)

    def validate_email(self, value):
        return value.strip().lower()
