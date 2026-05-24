from celery import Celery
from app.core.config import settings

celery = Celery(__name__, broker=settings.REDIS_URL or settings.CELERY_BROKER_URL or "redis://redis:6379/0")
celery.conf.result_backend = settings.REDIS_URL or "redis://redis:6379/0"
