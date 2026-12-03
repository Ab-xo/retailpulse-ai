"""Celery application configuration for background jobs."""

from celery import Celery
from celery.schedules import crontab

from app.core.config import settings

celery_app = Celery(
    "retailpulse",
    broker=settings.celery_broker_url,
    backend=settings.celery_result_backend,
    include=[
        "app.modules.imports.tasks",
        "app.modules.forecasting.tasks",
        "app.modules.replenishment.tasks",
    ],
)

# Celery configuration
celery_app.conf.update(
    task_serializer=settings.celery_task_serializer,
    result_serializer=settings.celery_result_serializer,
    accept_content=["json"],
    timezone=settings.celery_timezone,
    enable_utc=True,
    task_track_started=settings.celery_task_track_started,
    task_time_limit=settings.celery_task_time_limit,
    task_soft_time_limit=settings.celery_task_time_limit - 60,
    worker_prefetch_multiplier=1,
    worker_max_tasks_per_child=1000,
    result_expires=86400,  # 24 hours
    task_routes={
        "app.modules.imports.tasks.*": {"queue": "imports"},
        "app.modules.forecasting.tasks.*": {"queue": "forecasting"},
        "app.modules.replenishment.tasks.*": {"queue": "replenishment"},
    },
    beat_schedule={
        # Daily forecast generation at 2 AM UTC
        "generate-daily-forecasts": {
            "task": "app.modules.forecasting.tasks.generate_scheduled_forecasts",
            "schedule": crontab(hour=2, minute=0),
            "options": {"queue": "forecasting"},
        },
        # Daily replenishment recommendations at 3 AM UTC
        "generate-daily-replenishment": {
            "task": "app.modules.replenishment.tasks.generate_scheduled_replenishment",
            "schedule": crontab(hour=3, minute=0),
            "options": {"queue": "replenishment"},
        },
    },
)

# Auto-discover tasks
celery_app.autodiscover_tasks()


@celery_app.task(bind=True, ignore_result=True)
def debug_task(self) -> None:
    """Debug task for testing Celery."""
    print(f"Request: {self.request!r}")