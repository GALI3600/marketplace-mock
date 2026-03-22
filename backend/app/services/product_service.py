import math

from sqlalchemy import func
from sqlalchemy.orm import Session, joinedload

from app.models.product import Product
from app.schemas.product import ProductCreate, ProductListResponse, ProductUpdate


def get_products(
    db: Session,
    search: str | None = None,
    category_id: int | None = None,
    min_price: float | None = None,
    max_price: float | None = None,
    page: int = 1,
    per_page: int = 12,
) -> ProductListResponse:
    query = db.query(Product).options(joinedload(Product.category))

    if search:
        query = query.filter(Product.name.ilike(f"%{search}%"))
    if category_id:
        query = query.filter(Product.category_id == category_id)
    if min_price is not None:
        query = query.filter(Product.price >= min_price)
    if max_price is not None:
        query = query.filter(Product.price <= max_price)

    count_query = db.query(func.count(Product.id))
    if search:
        count_query = count_query.filter(Product.name.ilike(f"%{search}%"))
    if category_id:
        count_query = count_query.filter(Product.category_id == category_id)
    if min_price is not None:
        count_query = count_query.filter(Product.price >= min_price)
    if max_price is not None:
        count_query = count_query.filter(Product.price <= max_price)
    total = count_query.scalar() or 0

    pages = math.ceil(total / per_page) if total > 0 else 1
    offset = (page - 1) * per_page

    items = query.order_by(Product.created_at.desc()).offset(offset).limit(per_page).all()

    return ProductListResponse(
        items=items,
        total=total,
        page=page,
        per_page=per_page,
        pages=pages,
    )


def get_product(db: Session, product_id: int) -> Product | None:
    return (
        db.query(Product)
        .options(joinedload(Product.category))
        .filter(Product.id == product_id)
        .first()
    )


def create_product(db: Session, data: ProductCreate) -> Product:
    product = Product(**data.model_dump())
    db.add(product)
    db.commit()
    db.refresh(product)
    return get_product(db, product.id)


def update_product(db: Session, product_id: int, data: ProductUpdate) -> Product | None:
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        return None
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(product, key, value)
    db.commit()
    db.refresh(product)
    return get_product(db, product.id)


def delete_product(db: Session, product_id: int) -> bool:
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        return False
    db.delete(product)
    db.commit()
    return True
