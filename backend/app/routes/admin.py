from flask import Blueprint, request, jsonify
from app.models.admin import Admin
from app.models.business import Business
from app.extensions import db
from werkzeug.security import check_password_hash

admin_bp = Blueprint('admin', __name__)

@admin_bp.post("/admin/login")
def admin_login():
    data = request.json
    admin = Admin.query.filter_by(email=data["email"]).first()
    if admin and check_password_hash(admin.password, data["password"]):
        return jsonify({"message": "Login successful"}), 200
    return jsonify({"error": "Invalid credentials"}), 401

@admin_bp.get("/admin/vendors")
def get_vendors():
    vendors = Business.query.all()
    return jsonify([b.to_dict() for b in vendors])

@admin_bp.put("/admin/approve/<int:id>")
def approve_vendor(id):
    business = Business.query.get(id)
    business.is_approved = True
    db.session.commit()
    return jsonify({"message": "Vendor approved"})
