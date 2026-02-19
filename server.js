const express = require('express');
const dotenv = require('dotenv');
const { connectDB, sequelize } = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Sync models with MySQL
sequelize.sync({ alter: true })
  .then(() => console.log('Tables synced'));

  app.get('/', (req, res) => {
  res.send('API is running');
});
    
app.use('/api/books', require('./routes/books'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
