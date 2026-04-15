from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.user import User
from app.models.business import Business
from app.models.product import Product
from app.extensions import db

bp = Blueprint("businesses", __name__)

# --------------------------------------------------------------
# GET /businesses
# Public → Only approved
# Vendor → Approved + Their own
# Admin  → All businesses
# --------------------------------------------------------------
@bp.route("/", methods=["GET"])
@jwt_required(optional=True)
def get_businesses():
    identity = get_jwt_identity()
    user = User.query.get(identity) if identity else None

    query = Business.query

    if user is None:
        query = query.filter_by(is_approved=True)
    else:
        if user.role == "admin":
            pass
        elif user.role == "vendor":
            query = query.filter(
                (Business.is_approved == True) | (Business.user_id == user.id)
            )
        else:
            query = query.filter_by(is_approved=True)

    page = request.args.get("page", type=int, default=1)
    per_page = request.args.get("per_page", type=int, default=20)

    paginated = query.order_by(Business.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )

    items = []
    for b in paginated.items:
        items.append({
            "id": b.id,
            "user_id": b.user_id,
            "name": b.name,
            "description": b.description,
            "category": b.category,
            "address": b.address,
            "phone": b.phone,
            "logo": b.logo,
            "is_approved": b.is_approved,
            "created_at": b.created_at.isoformat() if b.created_at else None
        })

    return jsonify({
        "total": paginated.total,
        "page": paginated.page,
        "per_page": paginated.per_page,
        "pages": paginated.pages,
        "items": items
    }), 200
