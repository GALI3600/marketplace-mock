import os
import uuid

from fastapi import UploadFile

from app.config import settings

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}


async def save_upload(file: UploadFile) -> str:
    ext = os.path.splitext(file.filename or "file.jpg")[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise ValueError(f"Extensao nao permitida: {ext}")

    content = await file.read()
    if len(content) > settings.max_upload_size:
        raise ValueError("Arquivo muito grande (max 5MB)")

    os.makedirs(settings.upload_dir, exist_ok=True)
    filename = f"{uuid.uuid4()}{ext}"
    filepath = os.path.join(settings.upload_dir, filename)

    with open(filepath, "wb") as f:
        f.write(content)

    return f"/uploads/{filename}"
