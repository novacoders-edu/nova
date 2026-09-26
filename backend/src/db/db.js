const mongoose = require("mongoose");

async function connecttoDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connect successfilly.");
    return true;
  } catch (err) {
    console.error("Database connection failed", err);
    return false;
  }
}

module.exports = connecttoDB
