# Food Ordering System - Backend

Express.js backend for the food ordering application with JWT authentication.

## Features

✅ User Registration  
✅ User Login with JWT Token  
✅ Protected Menu Endpoint  
✅ In-memory User Database  
✅ CORS Support  
✅ Error Handling  

## Installation

```bash
npm install
```

## Running

```bash
npm start
```

Server runs on: `http://localhost:5000`

## API Endpoints

### Register New User
```
POST /api/register
Content-Type: application/json

{
  "email": "newuser@example.com",
  "password": "securepassword"
}

Response (201):
{
  "message": "User registered successfully",
  "userId": 3,
  "email": "newuser@example.com"
}
```

### Login
```
POST /api/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": 1,
  "email": "user@example.com"
}
```

### Get Menu (Protected)
```
GET /api/menu
Authorization: Bearer JWT_TOKEN

Response (200):
[
  {
    "id": 1,
    "name": "Margherita Pizza",
    "price": 12.99,
    "description": "Classic tomato and mozzarella pizza",
    "category": "Pizza"
  },
  ...
]
```

## Demo Credentials

- Email: `user@example.com`  
- Password: `password123`

Or

- Email: `admin@example.com`  
- Password: `admin123`

## Environment Variables

Create a `.env` file:

```
PORT=5000
JWT_SECRET=your_secret_key
NODE_ENV=development
```

## Notes

- Users are stored in memory (lost on server restart)
- Passwords are NOT hashed (use bcrypt in production)
- Only 2 demo users included by default
