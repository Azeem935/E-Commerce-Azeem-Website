import mysql.connector

def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="AZEEMK1234@$",
        database="ecommerce"
    )