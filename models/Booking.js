const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  car_name: String,
  car_price: Number,
  customer_name: String,
  email: String,
  phone: String,
  booking_status: {
    type: String,
    default: 'PENDING',
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Booking', bookingSchema);
