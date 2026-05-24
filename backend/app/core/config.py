from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DATABASE_URL: str
    SUPABASE_URL: str | None = None
    SUPABASE_KEY: str | None = None
    SUPABASE_SERVICE_ROLE_KEY: str | None = None
    OPENAI_API_KEY: str | None = None
    SERPER_API_KEY: str | None = None
    TAVILY_API_KEY: str | None = None
    REDIS_URL: str = "redis://localhost:6379/0"
    CELERY_BROKER_URL: str | None = None
    FRONTEND_ORIGINS: str | None = "http://localhost:3000"

    model_config = SettingsConfigDict(env_file=".env")


settings = Settings()
