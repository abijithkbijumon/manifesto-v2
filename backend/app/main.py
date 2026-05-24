from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import promises, analysis, updates, dashboard, categories
from app.core.config import settings
from app.db.session import init_db
import logging


def create_app() -> FastAPI:
    app = FastAPI(title="Manifesto Tracker API")

    origins = [o.strip() for o in (settings.FRONTEND_ORIGINS or "").split(",") if o.strip()]
    if origins:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=origins,
            allow_credentials=True,
            allow_methods=["*"],
            allow_headers=["*"],
        )

    app.include_router(promises.router)
    app.include_router(analysis.router)
    app.include_router(updates.router)
    app.include_router(dashboard.router)
    app.include_router(categories.router)

    @app.on_event("startup")
    async def startup():
        await init_db()
        logging.info("Starting Manifesto Tracker API")

    return app


app = create_app()
