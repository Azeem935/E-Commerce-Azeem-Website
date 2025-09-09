from flask import Flask, jsonify, render_template
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow frontend JS to access API

# Sample product data
products = [
    {"name": "Laptop", "category": "Electronics", "price": 120000},
    {"name": "Shoes", "category": "Fashion", "price": 3500},
    {"name": "Watch", "category": "Accessories", "price": 8000}
]

@app.route('/')
def home():
    return render_template("index.html")

@app.route('/api/products')
def get_products():
    return jsonify(products)

if __name__ == '__main__':
    app.run(debug=True)


    from flask import send_from_directory

@app.route('/images/<path:filename>')
def serve_image(filename):
    return send_from_directory('static/images', filename)