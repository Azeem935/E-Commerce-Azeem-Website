from flask import Blueprint, jsonify
from db import get_db

delete_bp = Blueprint('delete_bp', __name__)

@delete_bp.route('/delete/<int:id>', methods=['DELETE'])
def delete_product(id):
    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute("DELETE FROM products WHERE id = %s", (id,))
        db.commit()
        cursor.close()
        db.close()
        return jsonify({"message": f"Product ID {id} deleted successfully"})
    except Exception as e:
        print("Delete error:", e)
        return jsonify({"error": str(e)}), 500