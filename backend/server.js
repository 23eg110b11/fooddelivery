const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_change_this_in_production';

// CORS Configuration - Allow localhost for dev and Render domain for production
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:5000',
    'https://food-ordering-frontend.onrender.com',
    'https://food-ordering-backend.onrender.com'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// In-memory user database
let users = [
  { id: 1, email: 'user@example.com', password: 'password123' },
  { id: 2, email: 'admin@example.com', password: 'admin123' },
];

let nextUserId = 3;

// Mock menu items
const menuItems = [
  { id: 1, name: 'Margherita Pizza', price: 12.99, description: 'Classic tomato and mozzarella pizza', category: 'Pizza' },
  { id: 2, name: 'Garlic Bread', price: 5.99, description: 'Crispy bread with garlic butter', category: 'Starters' },
  { id: 3, name: 'Caesar Salad', price: 8.99, description: 'Fresh romaine with parmesan and croutons', category: 'Salad' },
  { id: 4, name: 'Grilled Chicken', price: 14.99, description: 'Herb-marinated chicken breast', category: 'Main Course' },
  { id: 5, name: 'Pasta Carbonara', price: 11.99, description: 'Creamy pasta with bacon and egg', category: 'Pasta' },
  { id: 6, name: 'Cheesecake', price: 6.99, description: 'New York style cheesecake', category: 'Dessert' },
  { id: 7, name: 'Fried Rice', price: 9.99, description: 'Wok-fried rice with mixed vegetables', category: 'Rice' },
  { id: 8, name: 'Spring Rolls', price: 4.99, description: 'Crispy rolls with vegetable filling', category: 'Starters' },
];

// JWT Authentication Middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

// Routes

/**
 * POST /api/register
 * Accepts: { email, password }
 * Returns: { message, userId, email }
 */
app.post('/api/register', (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create new user
    const newUser = {
      id: nextUserId++,
      email,
      password, // In production, hash the password!
    };

    users.push(newUser);

    res.status(201).json({
      message: 'User registered successfully',
      userId: newUser.id,
      email: newUser.email,
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

/**
 * POST /api/login
 * Accepts: { email, password }
 * Returns: { token, userId, email }
 */
app.post('/api/login', (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      userId: user.id,
      email: user.email,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

/**
 * GET /api/menu
 * Protected route - requires valid JWT token
 * Returns: Array of menu items
 */
app.get('/api/menu', authenticateJWT, (req, res) => {
  try {
    res.json(menuItems);
  } catch (error) {
    console.error('Menu fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch menu' });
  }
});

// Health check endpoints (unprotected)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`\n✅ Food Ordering Backend running on http://localhost:${PORT}`);
  console.log(`\n📋 Available Endpoints:`);
  console.log(`   POST   /api/register       → Create new account`);
  console.log(`   POST   /api/login          → Login and get JWT token`);
  console.log(`   GET    /api/menu           → Get menu items (protected)`);
  console.log(`   GET    /api/health         → Health check`);
  console.log(`\n📝 Demo Credentials:`);
  console.log(`   Email: user@example.com | Password: password123`);
  console.log(`   Email: admin@example.com | Password: admin123`);
  console.log(`\n👥 Users in database: ${users.length}\n`);
});

// Export for testing
module.exports = { app, users };
