const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/task_mongo_exp");
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Startup error:", error);
  }
};

module.exports = connectDB;