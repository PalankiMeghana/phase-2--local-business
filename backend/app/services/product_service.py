from app.extensions import db
from app.models.product import Product

def create_product(business_id, name, price, description, image):
    product = Product(
        business_id=business_id,
        name=name,
        price=price,
        description=description,
        image=image
    )

    db.session.add(product)
    db.session.commit()
    return product
