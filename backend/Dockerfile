# ============================
# 1) Builder stage
# ============================
FROM ghcr.io/astral-sh/uv:python3.14-bookworm-slim AS builder

ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY pyproject.toml uv.lock ./
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --frozen --no-dev --no-install-project

COPY . .
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --frozen --no-dev

# ============================
# 2) Runtime stage
# ============================
FROM python:3.14-slim-bookworm AS runtime

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PATH="/app/.venv/bin:$PATH"

WORKDIR /app

RUN useradd -m appuser \
    && mkdir -p /app/static /app/staticfiles \
    && chown -R appuser:appuser /app

COPY --from=builder --chown=appuser:appuser /app/.venv /app/.venv
COPY --from=builder --chown=appuser:appuser /app /app

USER appuser

# Note: if rota_static is mounted over /app/staticfiles in compose,
# also run collectstatic at container startup (or remove the volume if WhiteNoise serves it).
RUN python manage.py collectstatic --noinput

EXPOSE 31247

CMD ["gunicorn", "rota.wsgi:application", "--bind", "0.0.0.0:31247", "--workers", "2", "--worker-class", "gthread", "--threads", "2", "--timeout", "30", "--keep-alive", "2", "--max-requests", "1000", "--max-requests-jitter", "50"]