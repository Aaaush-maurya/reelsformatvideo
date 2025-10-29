const mongoose = require("mongoose");

const uri = process.env.MONGO_URI;

function connectDB() {
  mongoose
    .connect(
      uri,
      {
        dbName: "foodreels",
      }
    )
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.error("Error connecting to MongoDB:", err);
    });
}
module.exports = connectDB;
