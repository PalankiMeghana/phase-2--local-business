from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from ..services.auth_service import register_user, login_user
from app.models.user import User


auth_bp = Blueprint("auth", __name__)

# REGISTER
@auth_bp.post("/register")
def register():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Missing JSON data"}), 400
    
    return register_user(data)


# LOGIN
@auth_bp.post("/login")
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()

    if not user or not user.check_password(password):
        return {"message": "Invalid credentials"}, 401

    # FIX HERE
    token = create_access_token(identity=str(user.id))

    return {"access_token": token}, 200
