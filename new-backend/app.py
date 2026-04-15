import os
from datetime import datetime
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import (
    JWTManager, create_access_token, jwt_required, get_jwt_identity
)
from werkzeug.utils import secure_filename
from werkzeug.security import generate_password_hash, check_password_hash

# --- CONFIGURATION ---
app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Database Config (Creates localbiz.db automatically)
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'localbiz.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'dev-secret-key'  # Change for production

# Upload Config
UPLOAD_FOLDER = os.path.join(basedir, 'uploads')
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
os.makedirs(UPLOAD_FOLDER, exist_ok=True) # Create uploads folder if not exists

db = SQLAlchemy(app)
jwt = JWTManager(app)

# --- MODELS ---
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), default='customer')
    businesses = db.relationship('Business', backref='owner', lazy=True)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Business(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    name = db.Column(db.String(255), nullable=False)
    category = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    address = db.Column(db.String(255))
    city = db.Column(db.String(100))
    phone = db.Column(db.String(20))
    logo_url = db.Column(db.String(500))
    latitude = db.Column(db.Float, default=0.0)
    longitude = db.Column(db.Float, default=0.0)
    rating = db.Column(db.Float, default=0.0)
    review_count = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    products = db.relationship('Product', backref='business', lazy=True)

class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    business_id = db.Column(db.Integer, db.ForeignKey('business.id'), nullable=False)
    name = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Float, nullable=False)
    image_url = db.Column(db.String(500))

# --- HELPER FUNCTIONS ---
def save_file(file):
    if file:
        filename = secure_filename(file.filename)
        # Add timestamp to prevent overwrite
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        filename = f"{timestamp}_{filename}"
        file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
        return f"http://localhost:5000/uploads/{filename}"
    return None

# --- ROUTES ---

# 1. AUTH
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.json
    if User.query.filter_by(email=data['email']).first():
        return jsonify({"message": "Email already exists"}), 400
    user = User(name=data['name'], email=data['email'], role=data['role'])
    user.set_password(data['password'])
    db.session.add(user)
    db.session.commit()
    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": {"id": user.id, "name": user.name, "email": user.email, "role": user.role}}), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    user = User.query.filter_by(email=data['email']).first()
    if not user or not user.check_password(data['password']):
        return jsonify({"message": "Invalid credentials"}), 401
    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": {"id": user.id, "name": user.name, "email": user.email, "role": user.role}}), 200

# 2. PUBLIC BUSINESS ROUTES
@app.route('/api/businesses', methods=['GET'])
def get_businesses():
    category = request.args.get('category')
    search = request.args.get('q') or request.args.get('search')
    query = Business.query
    if category:
        query = query.filter(Business.category.ilike(f"%{category}%"))
    if search:
        query = query.filter(Business.name.ilike(f"%{search}%"))
    
    businesses = []
    for b in query.all():
        businesses.append({
            "id": b.id, "name": b.name, "category": b.category, 
            "description": b.description, "address": b.address,
            "city": b.city, "phone": b.phone, "logo_url": b.logo_url,
            "rating": b.rating, "review_count": b.review_count
        })
    return jsonify(businesses)

@app.route('/api/businesses/<int:id>', methods=['GET'])
def get_business_detail(id):
    b = Business.query.get_or_404(id)
    return jsonify({
        "id": b.id, "name": b.name, "category": b.category,
        "description": b.description, "address": b.address,
        "city": b.city, "phone": b.phone, "logo_url": b.logo_url,
        "rating": b.rating, "review_count": b.review_count,
        "latitude": b.latitude, "longitude": b.longitude,
        "email": b.owner.email
    })

@app.route('/api/businesses/<int:id>/products', methods=['GET'])
def get_products(id):
    products = Product.query.filter_by(business_id=id).all()
    return jsonify([{
        "id": p.id, "name": p.name, "price": p.price, 
        "description": p.description, "image_url": p.image_url
    } for p in products])

# 3. VENDOR ROUTES (PROTECTED)
@app.route('/api/vendor/businesses', methods=['POST'])
@jwt_required()
def add_business():
    user_id = get_jwt_identity()
    
    # Handle File Upload
    logo_url = None
    if 'logo' in request.files:
        logo_url = save_file(request.files['logo'])

    # Handle Form Data
    new_business = Business(
        user_id=user_id,
        name=request.form['name'],
        category=request.form['category'],
        description=request.form['description'],
        address=request.form['address'],
        city=request.form.get('city', 'Unknown'), # Default if missing
        phone=request.form.get('phone', ''),
        logo_url=logo_url
    )
    db.session.add(new_business)
    db.session.commit()
    return jsonify({"message": "Business created!"}), 201

@app.route('/api/vendor/my-business', methods=['GET'])
@jwt_required()
def get_my_business():
    user_id = get_jwt_identity()
    # For Phase 1, assume vendor has 1 business. Return the first one.
    business = Business.query.filter_by(user_id=user_id).first()
    if not business:
        return jsonify(None), 200 # No business yet
        
    return jsonify({
        "id": business.id, "name": business.name, "category": business.category
    })

@app.route('/api/products/add', methods=['POST'])
@jwt_required()
def add_product():
    # Expect business_id in form data
    business_id = request.form.get('business_id')
    image_url = None
    if 'image' in request.files:
        image_url = save_file(request.files['image'])
        
    new_product = Product(
        business_id=business_id,
        name=request.form['name'],
        description=request.form['description'],
        price=float(request.form['price']),
        image_url=image_url
    )
    db.session.add(new_product)
    db.session.commit()
    return jsonify({"message": "Product added"}), 201

# 4. STATIC FILES
@app.route('/uploads/<path:filename>')
def serve_uploads(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, port=5000)