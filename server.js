const express = require('express');
const dotenv = require('dotenv');
const { connectDB, sequelize } = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Serve static frontend
app.use(express.static('public'));

// Sync models with PostgreSQL
sequelize.sync({ alter: true })
  .then(() => console.log('Tables synced'));

// API routes
app.use('/api/books', require('./routes/books'));

// Root route already served by index.html
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
