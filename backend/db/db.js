
const mongoose = require("mongoose");
const MONGO_URI = "mongodb+srv://manipamarthi123:6O0eB1QdDbyEVIwY@cluster0.fw7gdfw.mongodb.net/testdb?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () =>{
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
