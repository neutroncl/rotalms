from django.db import models
from django.conf import settings
from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType
from utils.image_optimizer import ImageOptimizer

optimizer = ImageOptimizer(quality=85)


class Category(models.Model):
    title = models.CharField(max_length=150, unique=True)
    order = models.PositiveIntegerField(default=0)
    emoji = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return f"{self.emoji} {self.title}"


class Course(models.Model):
    # --- Basic Info ---
    slug = models.SlugField(blank=True, unique=True)
    title = models.CharField(max_length=300, null=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    summary = models.TextField(max_length=1000, blank=True, null=True)
    description = models.TextField(blank=True, null=True, help_text="Long 'About this course' text")
    picture = models.ImageField(upload_to="covers/", default='')
    featured = models.BooleanField(default=False)

    # --- Instructor & Metadata ---
    instructor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='courses'
    )
    level = models.CharField(
        max_length=50,
        choices=[
            ('beginner', 'Beginner Level'),
            ('intermediate', 'Intermediate Level'),
            ('advanced', 'Advanced Level')
        ],
        default='beginner'
    )
    language = models.CharField(max_length=50, default='English')

    # --- Duration & Stats ---
    duration_hours = models.PositiveIntegerField(default=0, help_text="e.g., 32")
    duration_weeks = models.PositiveIntegerField(default=0, help_text="e.g., 8 week program")
    rating = models.FloatField(default=0.0, help_text="e.g., 4.8")
    review_count = models.PositiveIntegerField(default=0, help_text="e.g., 98840")

    # Counts for the top header
    lessons_count = models.PositiveIntegerField(default=0)
    assignments_count = models.PositiveIntegerField(default=0)
    tasks_count = models.PositiveIntegerField(default=0)

    # --- Pricing & Discounts ---
    price = models.DecimalField(default=0, max_digits=10, decimal_places=2)
    original_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True,
                                         help_text="Crossed out price (e.g., 129)")
    discount_percentage = models.PositiveIntegerField(default=0, blank=True, null=True)

    # --- Lists & Tags (JSONField requires Django 3.1+) ---
    learning_outcomes = models.JSONField(default=list, blank=True, help_text="What you'll learn")
    requirements = models.JSONField(default=list, blank=True)
    gains = models.JSONField(default=list, blank=True, help_text="What you'll gain")
    tools = models.JSONField(default=list, blank=True, help_text="Tools you'll use (e.g., Figma, Notion)")
    target_audience = models.JSONField(default=list, blank=True, help_text="Who is this course for")

    # --- Badges / Highlights ---
    is_project_based = models.BooleanField(default=False)
    has_certificate = models.BooleanField(default=True)
    subtitle_available = models.BooleanField(default=False)
    figma_focused = models.BooleanField(default=False)

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        # Only process if an actual file was uploaded
        if self.picture and self.picture.name:
            self.picture = optimizer.process(self.picture, size=(900, 506))
        super().save(*args, **kwargs)


class Module(models.Model):
    """Groups CourseItems together (e.g., Module 1, Module 2)"""
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="modules")
    title = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.order}. {self.title}"


class CourseItem(models.Model):
    """Represents a single lesson, quiz, or live session inside a Module"""
    module = models.ForeignKey(Module, on_delete=models.CASCADE, related_name="items")
    title = models.CharField(max_length=200)

    # Polymorphic link to your separate apps (Lesson, Quiz, LiveSession, etc.)
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE)
    object_id = models.PositiveIntegerField()
    content_object = GenericForeignKey("content_type", "object_id")

    order = models.PositiveIntegerField(default=0)
    is_locked = models.BooleanField(default=False, help_text="Show lock icon until previous item is completed")

    def __str__(self):
        return f"{self.title} ({self.content_type})"