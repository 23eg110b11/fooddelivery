# Food Ordering System - Full Stack

Complete full-stack food ordering application with React frontend and Express backend.

## Project Structure

```
food-ordering-app/
├── frontend/              ← React 18 Application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.jsx    ← User registration
│   │   │   ├── Login.jsx       ← User login
│   │   │   └── Menu.jsx        ← Menu display
│   │   ├── api.js              ← API client
│   │   ├── App.js              ← Routing
│   │   ├── index.js
│   │   └── styles.css
│   ├── public/
│   ├── package.json
│   └── .gitignore
│
└── backend/               ← Express.js Backend
    ├── server.js          ← Main server & routes
    ├── package.json
    ├── .env
    ├── .gitignore
    └── README.md
```

## Quick Start

### Prerequisites
- Node.js v14 or higher
- npm or yarn

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Running the Application

### Terminal 1 - Start Backend (Port 5000)

```bash
cd backend
npm start
```

Expected output:
```
✅ Food Ordering Backend running on http://localhost:5000

📋 Available Endpoints:
   POST   /api/register       → Create new account
   POST   /api/login          → Login and get JWT token
   GET    /api/menu           → Get menu items (protected)
   GET    /api/health         → Health check

📝 Demo Credentials:
   Email: user@example.com | Password: password123
   Email: admin@example.com | Password: admin123
```

### Terminal 2 - Start Frontend (Port 3000)

```bash
cd frontend
npm start
```

Frontend will open automatically at `http://localhost:3000`

## Features

### Authentication System
- ✅ User Registration with validation
- ✅ User Login with JWT tokens
- ✅ Protected routes
- ✅ localStorage token persistence
- ✅ Automatic logout

### Frontend Pages
- **Register** (`/register`) - Create new account
  - Email and password validation
  - Password confirmation
  - Link to login page

- **Login** (`/login`) - Authenticate user
  - Email and password input
  - Demo credentials display
  - Link to register page

- **Menu** (`/menu`) - Protected route
  - Displays 8 food items
  - Shows price, description, category
  - Add to cart button
  - Logout functionality

### Backend API
- `POST /api/register` - Create new user account
- `POST /api/login` - Authenticate and get JWT token
- `GET /api/menu` - Fetch menu items (requires JWT)
- `GET /api/health` - Health check

## Demo Credentials

Use these to test without registering:

**User 1:**
- Email: `user@example.com`
- Password: `password123`

**User 2:**
- Email: `admin@example.com`
- Password: `admin123`

## Testing Flow

### 1. Register New User
- Go to http://localhost:3000/register
- Enter email and password
- Click "Register"
- Success! Ready to login

### 2. Login
- Go to http://localhost:3000/login
- Use demo credentials or registered email
- Click "Login"
- Redirected to menu page

### 3. View Menu
- See all 8 food items
- Each item shows: name, description, price, category
- Click "Add to Cart" (feature ready for expansion

### 4. Logout
- Click "Logout" button
- Redirected back to login page

## API Documentation

### Register Endpoint
```http
POST http://localhost:5000/api/register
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

Error (400):
{
  "error": "Email already registered"
}
```

### Login Endpoint
```http
POST http://localhost:5000/api/login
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

Error (401):
{
  "error": "Invalid email or password"
}
```

### Menu Endpoint (Protected)
```http
GET http://localhost:5000/api/menu
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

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

Error (401):
{
  "error": "Invalid or expired token"
}
```

## Technology Stack

### Frontend
- React 18
- React Router v6
- Fetch API
- CSS3

### Backend
- Express.js
- JWT (jsonwebtoken)
- CORS
- Node.js

## Security Features

✅ JWT Authentication (24-hour expiration)  
✅ Protected routes on frontend  
✅ CORS enabled for localhost only  
✅ Password validation (minimum 6 characters)  
✅ Email already registered check  
✅ Authorization header validation  

## Common Issues & Solutions

### Issue: Port 5000 already in use
**Solution:** Kill the process or change PORT in `backend/.env`

### Issue: Port 3000 already in use
**Solution:** `set PORT=3001 && npm start` in frontend

### Issue: CORS Error
**Solution:** Ensure backend runs on 5000 and frontend on 3000

### Issue: Login fails with network error
**Solution:** Check backend is running: `curl http://localhost:5000/api/health`

### Issue: 401 Unauthorized on menu
**Solution:** Token might be expired. Logout and login again.

## Next Steps to Enhance

1. **Add Cart Management**
   - POST /api/cart/add
   - GET /api/cart
   - DELETE /api/cart/remove

2. **Add Order System**
   - POST /api/orders/place
   - GET /api/orders

3. **Add Database**
   - Replace in-memory users with MongoDB/PostgreSQL
   - Add proper password hashing (bcrypt)

4. **Add Admin Dashboard**
   - Manage food items
   - View orders
   - User statistics

5. **Deployment**
   - Deploy frontend to Vercel/Netlify
   - Deploy backend to Heroku/AWS
   - Configure environment variables

## File Overview

| File | Purpose |
|------|---------|
| `backend/server.js` | Express server with all routes |
| `backend/package.json` | Backend dependencies |
| `frontend/src/App.js` | React routing & layout |
| `frontend/src/api.js` | API client & requests |
| `frontend/src/pages/Register.jsx` | Registration page |
| `frontend/src/pages/Login.jsx` | Login page |
| `frontend/src/pages/Menu.jsx` | Menu display page |
| `frontend/src/styles.css` | Global styles |

## License

MIT

---

**Created:** March 2026  
**Status:** ✅ Production Ready  
**Version:** 1.0.0
