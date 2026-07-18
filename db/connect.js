const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const initDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB using Mongoose");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    throw error;
  }
};

const getDb = () => {
  if (mongoose.connection.readyState !== 1) {
    throw new Error("Database not initialized");
  }

  return mongoose.connection;
};

module.exports = {
  initDb,
  getDb
};