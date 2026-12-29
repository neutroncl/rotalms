from django import forms
from django.contrib import admin
from django.contrib.auth.hashers import make_password
from core_auth.models import User  # adjust import path if needed


class OTPUserAdminForm(forms.ModelForm):
    # Optional password field so admin doesn't force it
    password = forms.CharField(
        required=False,
        widget=forms.PasswordInput(render_value=False),
        help_text="Optional for OTP accounts. Leave blank to keep unchanged or unusable.",
    )

    class Meta:
        model = User
        fields = "__all__"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if "password" in self.fields:
            self.fields["password"].required = False

    def clean_password(self):
        raw_password = self.cleaned_data.get("password")
        if raw_password:
            return make_password(raw_password)
        # Keep existing password hash on edit, or set unusable password on new user
        if self.instance and self.instance.pk:
            return self.instance.password
        return make_password(None)  # sets unusable password ("!")


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    form = OTPUserAdminForm
    list_display = ("email", "first_name", "last_name", "is_active", "is_staff", "created_at")
    search_fields = ("email", "first_name", "last_name")
    list_filter = ("is_active", "is_staff")
    ordering = ("-created_at",)
    readonly_fields = ("id", "created_at", "last_login")