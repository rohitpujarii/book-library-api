const { Sequelize } = require('sequelize');
require('dotenv').config(); // Load .env

const sequelize = new Sequelize(
  process.env.DB_NAME,       // <-- DB name
  process.env.DB_USER,       // <-- username
  process.env.DB_PASSWORD,   // <-- password
  {
    host: process.env.DB_HOST,  // <-- host
    dialect: 'mysql',
    logging: false,
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('MySQL Connected...');
  } catch (err) {
    console.error('Unable to connect to MySQL:', err);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
