from flask import Blueprint, request, jsonify
from db import get_db

update_bp = Blueprint('update_bp', __name__)

@update_bp.route('/update/<int:id>', methods=['PUT'])
def update_product(id):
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
            UPDATE products SET name=%s, description=%s, category=%s, brand=%s,
            rating=%s, stock=%s, warranty=%s, delivery=%s, price=%s, image=%s WHERE id=%s
        """
        values = tuple(data[field] for field in required_fields) + (id,)
        cursor.execute(query, values)
        db.commit()
        cursor.close()
        db.close()

        return jsonify({"message": f"Product ID {id} updated successfully"})

    except Exception as e:
        print("Update error:", e)
        return jsonify({"error": str(e)}), 500