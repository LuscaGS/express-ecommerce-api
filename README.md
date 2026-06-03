
```markdown
# express-ecommerce-api

A RESTful API for an e-commerce platform built with Node.js, Express, PostgreSQL, and JWT authentication.

## Features

- User registration and authentication with JWT
- Role-based access control (user / admin)
- Full CRUD for products
- Category management
- Protected routes with Bearer Token

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** PostgreSQL
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcryptjs

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/LuscaGS/express-ecommerce-api.git
   cd express-ecommerce-api
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up environment variables — create a `.env` file in the root:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=ecommerce
   JWT_SECRET=your_secret_key
   ```

4. Create the database and tables by running `database.sql` in your PostgreSQL client

5. Start the development server
   ```bash
   npm run dev
   ```

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/auth/register` | Public | Register a new user |
| POST | `/auth/login` | Public | Login and receive a JWT |

### Users
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/users/me` | Authenticated | Get current user profile |

### Categories
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/categories` | Authenticated | Create a new category |
| GET | `/categories` | Authenticated | List all categories |

### Products
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/products` | Authenticated | Create a new product |
| GET | `/products` | Authenticated | List all products |
| GET | `/products/:id` | Authenticated | Get a product by ID |
| PUT | `/products/:id` | Authenticated (owner) | Update a product |
| DELETE | `/products/:id` | Admin only | Delete a product |

## Authentication

All protected routes require a Bearer Token in the `Authorization` header:

```
Authorization: Bearer <your_token>
```

## Roles

| Role | Permissions |
|------|-------------|
| `user` | Register, login, manage own products, view categories |
| `admin` | All user permissions + delete any product |

## Testing

Import the `Ecommerce-api.postman_collection.json` file into Postman to test all endpoints.

## Project Structure

```
src/
├── config/         # Database connection
├── controllers/    # Route handlers
├── middlewares/    # JWT auth and admin check
├── routes/         # Route definitions
└── app.js          # Express app entry point
```

## License

MIT
```
