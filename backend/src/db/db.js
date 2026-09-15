const mongoose = require("mongoose");

async function connecttoDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connect successfilly.");
  } catch (err) {
    console.error("Database connection failed", err);
  }
}

module.exports = connecttoDB
