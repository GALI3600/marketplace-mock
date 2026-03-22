from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://marketplace:marketplace123@localhost:5432/marketplace"
    upload_dir: str = "uploads"
    max_upload_size: int = 5 * 1024 * 1024  # 5MB

    class Config:
        env_file = ".env"


settings = Settings()
