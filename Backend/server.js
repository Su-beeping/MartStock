const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/grocery', require('./routes/grocery'));
app.use('/api/cosmetics', require('./routes/cosmetics'));
app.use('/api/dryfruits', require('./routes/dryfruits'));
app.use('/api/snacks', require('./routes/snacks'));

// Test route
app.get('/', (req, res) => {
  res.json({ message: '✅ MartStock API is running!' });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected!');
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
  });
