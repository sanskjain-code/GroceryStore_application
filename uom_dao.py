from sql_connection import get_sql_connection
import mysql.connector

def get_uoms(connection):
    cursor = connection.cursor(buffered=True)
    query = "SELECT * FROM college.uom"

    try:
        cursor.execute(query)
            
        response = []
        for (uom_id, uom_name) in cursor:
            response.append(
                {
                    'uom_id' : uom_id,
                    'uom_name':uom_name
                }
            )
        return response
    finally:
        cursor.close()

if __name__ == '__main__':
    connection = get_sql_connection()
    print(get_uoms(connection))