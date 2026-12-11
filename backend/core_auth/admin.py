from django.contrib import admin
from core_auth.models import User  # adjust import path if needed


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ("email", "first_name", "last_name", "is_active", "is_staff", "created_at")
    search_fields = ("email", "first_name", "last_name")
    list_filter = ("is_active", "is_staff")
    ordering = ("-created_at",)
    readonly_fields = ("id", "created_at", "last_login")