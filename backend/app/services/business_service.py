from app.extensions import db
from app.models.business import Business

def create_business(user_id, data):
    business = Business(
        user_id=user_id,
        name=data.get("name"),
        description=data.get("description"),
        category=data.get("category"),
        address=data.get("address"),
        phone=data.get("phone"),
        logo=data.get("logo")   # 🔥 store image path
    )

    db.session.add(business)
    db.session.commit()
    return business
