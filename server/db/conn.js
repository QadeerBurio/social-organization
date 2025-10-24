// server/db/conn.js
const mongoose = require("mongoose");
require("dotenv").config({ path: "./config.env" });

const connectDB = async () => {
  try {
    const db = process.env.DATABASE;
    mongoose.set("strictQuery", false);

    await mongoose.connect(db, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`
=========================================
✅  MongoDB Connection Successful
📦  Database: Social Project
🕒  Time: ${new Date().toLocaleString()}
=========================================
`);
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
