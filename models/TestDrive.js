const mongoose = require("mongoose");

const testDriveSchema = new mongoose.Schema({
  car_name: String,
  car_price: Number,
  customer_name: String,
  email: String,
  phone: String,
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("TestDrive", testDriveSchema);
