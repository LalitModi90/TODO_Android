const mongoose = require("mongoose");
const { url } = require("./env");

const connectDB = async () => {
  try {
    if (!url) {
      throw new Error("MONGODB_URI is not defined in .env");
    }

    const conn = await mongoose.connect(url);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
