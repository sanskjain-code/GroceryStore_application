# Grocery Store Management System

A web-based Grocery Store Management System developed using Python, Flask, MySQL, HTML, CSS, and JavaScript. The application helps manage grocery products, maintain inventory records, and handle customer orders through an interactive interface.

## Overview

The Grocery Store Management System is designed to simplify day-to-day grocery store operations. It connects a web-based frontend with a Flask backend and a MySQL database to manage product information and customer orders.

## Features

- **Product Management:** Add, update, view, and delete grocery products.
- **Order Management:** Place customer orders and maintain order records.
- **Inventory Management:** Store and manage product information.
- **Database Integration:** Maintain product and order details using MySQL.
- **API Integration:** Exchange data between the frontend and backend using Flask API endpoints.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Backend framework and API development |
| MySQL | Database management |
| HTML | Webpage structure |
| CSS | Styling and layout |
| JavaScript | Frontend functionality |
| jQuery | Frontend interactions |
| Bootstrap | UI styling and responsive layout |

## Project Structure

```text
Grocery-Store-Management-System/
│
├── backend/
│   ├── server.py
│   ├── products_dao.py
│   ├── orders_dao.py
│   ├── uom_dao.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── manage-product.html
│   ├── order.html
│   ├── css/
│   ├── js/
│   └── images/
│
├── database/
│   └── grocery_store.sql
│
├── .gitignore
└── README.md
```

*Note: The structure may vary depending on the final project implementation.*

## Database

The application uses MySQL to store and manage grocery store data.

Main database tables include:

- **products:** Stores product information.
- **uom:** Stores units of measurement.
- **orders:** Stores customer order information.
- **order_details:** Stores individual products associated with each order.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sanskjain-code/Grocery-Store-Management-System.git
```

### 2. Navigate to the Project Directory

```bash
cd Grocery-Store-Management-System
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### 5. Configure MySQL

- Install and start MySQL.
- Create the required database.
- Import the SQL file from the `database` folder.
- Configure your database connection settings.

### 6. Run the Application

Navigate to the backend directory and run:

```bash
python server.py
```

Open the application using the local URL displayed in the terminal.


## Learning Outcomes

Through this project, I am gaining practical experience in:

- Python backend development.
- Flask routing and API development.
- MySQL database connectivity and SQL operations.
- Frontend and backend integration.
- Handling HTTP requests and JSON responses.
- Managing relational data using primary and foreign keys.

## Future Improvements

- User authentication and authorization.
- Improved inventory tracking.
- Sales reports and analytics.
- Better order management and validation.

## Author

**Sanskriti Jain**

- GitHub: [sanskjain-code](https://github.com/sanskjain-code)
- LinkedIn: [Sanskriti Jain](https://www.linkedin.com/in/sanskriti-jain-0a9229241/)

---

*This project is being developed as a practical learning project to strengthen my understanding of full-stack application development.*
