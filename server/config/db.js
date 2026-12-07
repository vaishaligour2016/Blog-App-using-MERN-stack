const mongoose = require("mongoose");
require("dotenv").config();

mongoose.set("strictQuery", false);

const mongoUri =
  process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/blog?replicaSet=rs0";

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("MongoDB connected successfully!");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
