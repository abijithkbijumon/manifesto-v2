import asyncio
import sys
from argparse import ArgumentParser
from pathlib import Path

import asyncpg
from sqlalchemy.engine import make_url

# Ensure the backend root is importable when running this script directly.
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from app.core.config import settings
from app.db.session import init_db
from scripts.seed import seed


def parse_args() -> ArgumentParser:
    parser = ArgumentParser(
        description="Set up the Manifesto Tracker backend database from scratch."
    )
    parser.add_argument(
        "--create-db",
        action="store_true",
        help="Create the PostgreSQL database if it does not exist.",
    )
    parser.add_argument(
        "--init",
        action="store_true",
        help="Create tables from SQLAlchemy models.",
    )
    parser.add_argument(
        "--seed",
        action="store_true",
        help="Seed sample data after initialization.",
    )
    parser.add_argument(
        "--all",
        action="store_true",
        help="Run create-db, init, and seed steps together.",
    )
    return parser.parse_args()


from typing import Tuple


def get_admin_dsn(database_url: str) -> Tuple[str, str]:
    url = make_url(database_url)
    if url.drivername not in ("postgresql", "postgresql+asyncpg"):
        raise ValueError("Automatic database creation currently supports PostgreSQL only.")

    if not url.database:
        raise ValueError("DATABASE_URL must include a database name.")

    admin_url = url.set(database="postgres")
    dsn = str(admin_url)
    if admin_url.drivername == "postgresql":
        dsn = dsn.replace("postgresql://", "postgresql+asyncpg://", 1)
    return dsn, url.database


async def create_database(database_url: str) -> None:
    admin_dsn, database_name = get_admin_dsn(database_url)

    if database_name == "postgres":
        print("Database name is 'postgres'. Skipping database creation.")
        return

    print(f"Checking whether database '{database_name}' exists...")
    try:
        conn = await asyncpg.connect(dsn=admin_dsn)
        exists = await conn.fetchval(
            "SELECT 1 FROM pg_database WHERE datname=$1", database_name
        )
        if exists:
            print(f"✓ Database '{database_name}' already exists.")
        else:
            await conn.execute(f'CREATE DATABASE "{database_name}"')
            print(f"✓ Created database '{database_name}'.")
        await conn.close()
    except Exception as exc:
        print("✗ Failed to create or verify the database.")
        print("Check that Postgres is running, the credentials are correct, and the user has CREATE DATABASE privileges.")
        raise


async def setup_database(create_db: bool, init: bool, seed_data: bool) -> None:
    if create_db:
        await create_database(settings.DATABASE_URL)

    if init:
        print("Creating tables from SQLAlchemy models...")
        await init_db()
        print("✓ Tables created (or already exist).")

    if seed_data:
        print("Seeding sample data...")
        await seed()
        print("✓ Sample data seeded.")


def main() -> None:
    args = parse_args()

    if not (args.create_db or args.init or args.seed or args.all):
        print("No actions specified. Use --help to see available options.")
        sys.exit(0)

    create_db = args.create_db or args.all
    init = args.init or args.all
    seed_data = args.seed or args.all

    try:
        asyncio.run(setup_database(create_db=create_db, init=init, seed_data=seed_data))
    except Exception:
        sys.exit(1)


if __name__ == "__main__":
    main()
