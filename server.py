from flask import Flask, request, jsonify
from flask_cors import CORS
import products_dao
import order_dao
import uom_dao
import json
from sql_connection import get_sql_connection

app = Flask(__name__)

CORS(app, resources={
    r"/*": {
        "origins": [
            "http://127.0.0.1:5500",
            "http://localhost:5500"
        ]
    }
})

connection = get_sql_connection()

@app.route('/getAllOrders',methods=['GET'])
def get_orders():
    orders = order_dao.get_all_orders(connection)
    response = jsonify(orders)
    response.headers.add('Access-Control-Allow-Origin','*')
    return response

@app.route('/getProducts',methods=['GET'])
def get_products():
    products = products_dao.get_all_products(connection)
    response = jsonify(products)
    response.headers.add('Access-Control-Allow-Origin','*')
    return response

@app.route('/getUom',methods=['GET'])
def get_UOM():
    response = uom_dao.get_uoms(connection)
    response = jsonify(response)
    response.headers.add('Access-Control-Allow-Origin','*')
    return response

@app.route('/insertOrder',methods=['POST'])
def get_InsertOrders():
    request_payload = json.loads(request.form['data'])
    order_id = order_dao.insert_order(connection, request_payload)
    response = jsonify({
        'order_id' : order_id
    })
    response.headers.add('Access-Control-Allow-Origin','*')
    return response

@app.route('/insertProduct',methods=['POST'])
def get_InsertProducts():
    request_payload = json.loads(request.form['data'])
    product_id = products_dao.insert_new_product(connection, request_payload)
    response = jsonify({
        'product_id' : product_id
    })
    response.headers.add('Access-Control-Allow-Origin','*')
    return response


@app.route('/updateProduct', methods=['PUT'])
def get_UpdateProducts():
    request_payload = json.loads(request.form['data'])
    product_id = products_dao.edit_product(connection, request_payload)

    return jsonify({
        'product_id': product_id
    })

@app.route('/deleteProduct', methods=['POST'])
def get_deleteProducts():
    product_id = request.form['product_id']

    return_id = products_dao.delete_product(connection, product_id)

    response = jsonify({
        'product_id': return_id
    })

    response.headers.add('Access-Control-Allow-Origin', '*')
    return response

if __name__ == '__main__':
    print("Starting python flask server for grocery store management system")
    print(app.url_map)
    app.run(port=5000)