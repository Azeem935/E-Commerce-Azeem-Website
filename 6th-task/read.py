from flask import Blueprint, jsonify
from db import get_db

read_bp = Blueprint('read_bp', __name__)

@read_bp.route('/products', methods=['GET'])
def get_products():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT * FROM products")
        products = cursor.fetchall()
        cursor.close()
        db.close()
        return jsonify(products)
    except Exception as e:
        print("Read error:", e)
        return jsonify({"error": str(e)}), 500