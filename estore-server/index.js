const express = require('express');
const productCategories = require('./routes/productCategories');
const cors = require('cors');
const user = require('./routes/users');
const products = require('./routes/products');
const bodyParser = require('body-parser');
const orders = require("./routes/orders");
const checkout = require("./routes/checkout");
const app = express();
const PORT = 5001;

// Global error handler for uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    // Keep the server running despite errors
});

// Global error handler for unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    // Keep the server running despite errors
});

app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:4201', 'http://localhost:64179'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));
app.use(bodyParser.json());

// Error handling middleware for JSON parsing errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON' });
    }
    next(err);
});

app.use('/productCategories', productCategories);
app.use('/products', products);
app.use('/users', user);
app.use('/orders',orders);
app.use('/checkout',checkout)

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error('Express error:', err.stack);
    res.status(500).json({
        error: 'Something went wrong!',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
    });
});

// Add a health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

const server = app.listen(PORT, () => {
    console.log('Server is running on port 5001');
});

// Handle server errors
server.on('error', (err) => {
    console.error('Server error:', err);
    // Attempt to restart or recover
});