from flask import Blueprint, request, jsonify
from db import get_db

create_bp = Blueprint('create_bp', __name__)

@create_bp.route('/create', methods=['POST'])
def create_product():
    try:
        data = request.get_json()
        required_fields = ['name', 'description', 'category', 'brand', 'rating',
                           'stock', 'warranty', 'delivery', 'price', 'image']
        missing = [field for field in required_fields if field not in data]
        if missing:
            return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

        db = get_db()
        cursor = db.cursor()
        query = """
            INSERT INTO products (name, description, category, brand, rating, stock, warranty, delivery, price, image)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        values = tuple(data[field] for field in required_fields)
        cursor.execute(query, values)
        db.commit()
        cursor.close()
        db.close()

        return jsonify({"message": f"Product '{data['name']}' created successfully"})

    except Exception as e:
        print("Create error:", e)
        return jsonify({"error": str(e)}), 500