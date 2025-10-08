require('dotenv').config(); // To load environment variables from .env file
const express = require('express');
const db = require('./config/database'); // This will automatically connect and initialize

const app = express();
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const cartRoutes = require('./routes/cartRoutes');
const addressRoutes = require('./routes/addressRoutes'); // Import address routes
const orderRoutes = require('./routes/orderRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
// Middleware to parse JSON bodies
app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes); 
app.use('/api/payments', paymentRoutes);
app.use('/api/reviews', reviewRoutes);
// A simple test route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the E-Commerce API!' });
});

// We will add our main routes here later
// const authRoutes = require('./routes/authRoutes');
// app.use('/api/auth', authRoutes);


const PORT = process.env.PORT || 3000;
app.use('/api/auth', authRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

app.use('/api/addresses', addressRoutes); // Use address routes
app.use('/api/orders', orderRoutes);