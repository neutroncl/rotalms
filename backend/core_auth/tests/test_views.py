from unittest.mock import patch

from django.core.cache import cache
from django.test import TestCase, override_settings
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import AccessToken

from core_auth.api.v1.serializers.token import ProgressiveTokenSerializer
from core_auth.models import OTP, User


class OTPRequestViewTests(TestCase):

    def setUp(self):
        self.client = APIClient()
        # Throttle counters live in the cache, which persists across tests
        cache.clear()

    @override_settings(EMAIL_SANDBOX=True, DEBUG=True)
    @patch("core_auth.api.v1.views.otp.send_otp_email")
    def test_request_otp_creates_user_and_returns_debug_otp(self, mock_task):
        response = self.client.post(
            "/api/v1/auth/otp/request/",
            {"email": "student@example.com"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["detail"], "OTP sent successfully.")

        user = User.objects.get(email="student@example.com")
        otp = OTP.objects.get(user=user)
        self.assertEqual(response.data["_debug_otp"], otp.code)
        mock_task.enqueue.assert_called_once_with("student@example.com", otp.code)

    @override_settings(EMAIL_SANDBOX=True, DEBUG=False)
    @patch("core_auth.api.v1.views.otp.send_otp_email")
    def test_debug_otp_never_returned_when_debug_is_off(self, mock_task):
        response = self.client.post(
            "/api/v1/auth/otp/request/",
            {"email": "student@example.com"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertNotIn("_debug_otp", response.data)

    @patch("core_auth.api.v1.views.otp.send_otp_email")
    def test_request_otp_invalidates_previous_codes(self, mock_task):
        user = User.objects.create_user(email="student@example.com")
        OTP.objects.create(user=user)

        self.client.post(
            "/api/v1/auth/otp/request/",
            {"email": "student@example.com"},
            format="json",
        )

        self.assertEqual(OTP.objects.count(), 2)
        self.assertEqual(OTP.objects.filter(is_used=False).count(), 1)

    @patch("core_auth.api.v1.views.otp.send_otp_email")
    def test_request_otp_reuses_existing_user_case_insensitively(self, mock_task):
        User.objects.create_user(email="student@example.com")

        response = self.client.post(
            "/api/v1/auth/otp/request/",
            {"email": "  STUDENT@Example.COM  "},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(User.objects.filter(email__iexact="student@example.com").count(), 1)
        mock_task.enqueue.assert_called_once()

    @patch("core_auth.api.v1.views.otp.send_otp_email")
    def test_request_otp_does_not_issue_codes_for_inactive_users(self, mock_task):
        User.objects.create_user(email="student@example.com", is_active=False)

        response = self.client.post(
            "/api/v1/auth/otp/request/",
            {"email": "student@example.com"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["detail"], "OTP sent successfully.")
        self.assertEqual(OTP.objects.count(), 0)
        mock_task.enqueue.assert_not_called()

    def test_request_otp_rejects_invalid_email(self):
        response = self.client.post("/api/v1/auth/otp/request/", {"email": "nope"}, format="json")
        self.assertEqual(response.status_code, 400)


class OTPVerifyViewTests(TestCase):

    def setUp(self):
        self.client = APIClient()
        cache.clear()
        self.user = User.objects.create_user(email="student@example.com")
        self.otp = OTP.objects.create(user=self.user)

    def test_verify_returns_token_pair_and_burns_otp(self):
        response = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": self.user.email, "code": self.otp.code},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertIn("refresh", response.data)
        self.assertIn("access", response.data)
        self.assertFalse(response.data["profile_complete"])
        self.assertFalse(response.data["is_admin"])

        self.otp.refresh_from_db()
        self.assertTrue(self.otp.is_used)

    def test_verify_returns_is_admin_for_staff_user(self):
        self.user.is_staff = True
        self.user.save(update_fields=["is_staff"])

        response = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": self.user.email, "code": self.otp.code},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["is_admin"])
        self.assertNotIn("is_staff", response.data)
        self.assertNotIn("is_superuser", response.data)

    def test_verify_accepts_case_insensitive_email(self):
        response = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": "STUDENT@Example.COM", "code": self.otp.code},
            format="json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertIn("access", response.data)

    def test_verify_rejects_wrong_code(self):
        response = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": self.user.email, "code": "000000"},
            format="json",
        )
        self.assertEqual(response.status_code, 400)

    def test_wrong_code_and_unknown_email_return_identical_error(self):
        wrong_code = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": self.user.email, "code": "000000"},
            format="json",
        )
        unknown_email = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": "nobody@example.com", "code": "000000"},
            format="json",
        )

        self.assertEqual(wrong_code.status_code, 400)
        self.assertEqual(unknown_email.status_code, 400)
        self.assertEqual(wrong_code.data["detail"], unknown_email.data["detail"])

    def test_used_otp_cannot_be_reused(self):
        self.otp.is_used = True
        self.otp.save(update_fields=["is_used"])

        response = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": self.user.email, "code": self.otp.code},
            format="json",
        )
        self.assertEqual(response.status_code, 400)

    def test_expired_otp_returns_generic_error(self):
        self.otp.expires_at = self.otp.created_at.replace(year=2000)
        self.otp.save(update_fields=["expires_at"])

        response = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": self.user.email, "code": self.otp.code},
            format="json",
        )
        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.data["detail"], "Invalid or expired OTP.")

    def test_otp_is_burned_after_max_failed_attempts(self):
        for _ in range(OTP.MAX_ATTEMPTS):
            response = self.client.post(
                "/api/v1/auth/otp/verify/",
                {"email": self.user.email, "code": "000000"},
                format="json",
            )
            self.assertEqual(response.status_code, 400)

        # Even the correct code is rejected once the attempt budget is spent
        response = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": self.user.email, "code": self.otp.code},
            format="json",
        )
        self.assertEqual(response.status_code, 400)

        self.otp.refresh_from_db()
        self.assertEqual(self.otp.attempts, OTP.MAX_ATTEMPTS)
        self.assertTrue(self.otp.is_used)

    def test_inactive_user_cannot_verify(self):
        self.user.is_active = False
        self.user.save(update_fields=["is_active"])

        response = self.client.post(
            "/api/v1/auth/otp/verify/",
            {"email": self.user.email, "code": self.otp.code},
            format="json",
        )
        self.assertEqual(response.status_code, 400)
        self.otp.refresh_from_db()
        self.assertFalse(self.otp.is_used)


class TokenRefreshViewTests(TestCase):

    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email="student@example.com")

    def test_refresh_rotates_and_blacklists_old_token(self):
        refresh = ProgressiveTokenSerializer.get_token(self.user)

        first = self.client.post(
            "/api/v1/auth/token/refresh/",
            {"refresh": str(refresh)},
            format="json",
        )
        self.assertEqual(first.status_code, 200)
        self.assertIn("access", first.data)
        self.assertIn("refresh", first.data)

        # The old refresh token is blacklisted after rotation
        second = self.client.post(
            "/api/v1/auth/token/refresh/",
            {"refresh": str(refresh)},
            format="json",
        )
        self.assertEqual(second.status_code, 401)


class LogoutViewTests(TestCase):

    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email="student@example.com")

    def test_logout_blacklists_refresh_token(self):
        refresh = ProgressiveTokenSerializer.get_token(self.user)

        response = self.client.post(
            "/api/v1/auth/logout/",
            {"refresh": str(refresh)},
            format="json",
        )
        self.assertEqual(response.status_code, 205)

        refresh_response = self.client.post(
            "/api/v1/auth/token/refresh/",
            {"refresh": str(refresh)},
            format="json",
        )
        self.assertEqual(refresh_response.status_code, 401)

    def test_logout_requires_a_token(self):
        response = self.client.post("/api/v1/auth/logout/", {}, format="json")
        self.assertEqual(response.status_code, 400)

    def test_logout_rejects_invalid_token(self):
        response = self.client.post(
            "/api/v1/auth/logout/",
            {"refresh": "not-a-jwt"},
            format="json",
        )
        self.assertEqual(response.status_code, 400)


class UserProfileViewTests(TestCase):

    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(email="student@example.com")

    def test_me_requires_authentication(self):
        response = self.client.get("/api/v1/auth/me/")
        self.assertEqual(response.status_code, 401)

    def test_get_me_returns_profile_without_minting_tokens(self):
        self.client.force_authenticate(self.user)
        response = self.client.get("/api/v1/auth/me/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["email"], self.user.email)
        self.assertNotIn("refresh", response.data)
        self.assertNotIn("access", response.data)

    def test_get_me_returns_is_admin_single_role_flag(self):
        self.client.force_authenticate(self.user)
        student_response = self.client.get("/api/v1/auth/me/")
        self.assertFalse(student_response.data["is_admin"])
        self.assertNotIn("is_staff", student_response.data)
        self.assertNotIn("is_superuser", student_response.data)

        admin = User.objects.create_user(
            email="admin@example.com",
            is_staff=True,
            is_superuser=True,
        )
        self.client.force_authenticate(admin)
        admin_response = self.client.get("/api/v1/auth/me/")
        self.assertTrue(admin_response.data["is_admin"])
        self.assertNotIn("is_staff", admin_response.data)
        self.assertNotIn("is_superuser", admin_response.data)

    def test_patch_me_completes_profile(self):
        self.client.force_authenticate(self.user)
        response = self.client.patch(
            "/api/v1/auth/me/",
            {"first_name": "Jane", "last_name": "Doe"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, "Jane")
        self.assertEqual(self.user.last_name, "Doe")
        self.assertTrue(response.data["profile_complete"])
        self.assertIn("refresh", response.data)
        self.assertIn("access", response.data)

        access = AccessToken(response.data["access"])
        self.assertTrue(access.payload["profile_complete"])

    def test_patch_me_updates_bio(self):
        self.client.force_authenticate(self.user)
        response = self.client.patch(
            "/api/v1/auth/me/",
            {"bio": "Hello there"},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.user.refresh_from_db()
        self.assertEqual(self.user.bio, "Hello there")

    def test_patch_me_rejects_null_bio(self):
        # Regression: bio=None used to crash with an IntegrityError (500)
        self.client.force_authenticate(self.user)
        response = self.client.patch(
            "/api/v1/auth/me/",
            {"bio": None},
            format="json",
        )
        self.assertEqual(response.status_code, 400)
