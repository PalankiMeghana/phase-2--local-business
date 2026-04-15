import os
from flask import send_from_directory
import pymysql
from flask import Flask
from app.config import Config
from app.extensions import db, migrate, jwt, cors  # Add cors here

pymysql.install_as_MySQLdb()


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # ---- DATABASE URI ----
    app.config["SQLALCHEMY_DATABASE_URI"] = (
        f"mysql+pymysql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}"
        f"@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # ---- Initialize Extensions ----
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(app, resources={r"/api/*": {"origins": "*"}})  # Add this line

    # ---- Import Models ----
    from app.models.user import User
    from app.models.business import Business
    from app.models.product import Product

    # ---- Create Tables ----
    with app.app_context():
        pass
        #db.create_all()

    # ---- Register API Blueprints ----
    from app.routes.auth import auth_bp
    app.register_blueprint(auth_bp, url_prefix="/api/auth")

    from app.routes.businesses import bp as businesses_bp
    
# So change your backend to:
    app.register_blueprint(businesses_bp, url_prefix="/api/businesses")
    
    from app.routes.admin import admin_bp
    app.register_blueprint(admin_bp, url_prefix="/api/admin")

    # ---- Register Admin UI Blueprint ----
    from app.routes.admin_ui import admin_ui_bp
    app.register_blueprint(admin_ui_bp)

    # Serve uploaded images
    @app.route('/uploads/<path:filename>')
    def uploaded_file(filename):
        upload_folder = app.config["UPLOAD_FOLDER"]
        return send_from_directory(upload_folder, filename)

    return app