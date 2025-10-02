# Greenleaf Cart Express

Greenleaf Cart Express is an e-commerce backend built with Express.js, designed to manage products, users, and orders for an online store.

## Features

- RESTful API for products, users, and orders
- User authentication and authorization
- Shopping cart management
- Order processing
- MongoDB integration for data persistence

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)

### Installation

1. Clone the repository:
    ```bash
    git clone https://github.com/yourusername/greenleaf-cart-express.git
    cd greenleaf-cart-express
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Create a `.env` file and configure your environment variables (e.g., MongoDB URI, JWT secret).

4. Start the server:
    ```bash
    npm start
    ```

## API Endpoints

| Method | Endpoint           | Description               |
|--------|--------------------|---------------------------|
| GET    | /api/products      | List all products         |
| POST   | /api/products      | Add a new product         |
| GET    | /api/users         | List all users            |
| POST   | /api/auth/login    | User login                |
| POST   | /api/orders        | Create a new order        |

## Folder Structure

```
greenleaf-cart-express/
├── controllers/
├── models/
├── routes/
├── middleware/
├── .env.example
├── server.js
└── README.md
```

## License

This project is licensed under the MIT License.

## Author

- [Anshumala Pandit](https://github.com/yourusername)
- Inspired by Coursera React projects
