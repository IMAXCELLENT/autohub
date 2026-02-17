const express = require('express');
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose');
const TestDrive = require('./models/TestDrive');
const Booking = require('./models/Booking');   // we'll create this file too

const app = express();
const PORT = 5000;

// ---------- MIDDLEWARE ----------
app.use(express.json());
app.use(cors());

// Serve static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// Default route (home page)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ---------- MONGODB CONNECTION ----------
mongoose
  .connect('mongodb://127.0.0.1:27017/auto_hub')
  .then(() => {
    console.log('✅ Connected to MongoDB (auto_hub)');
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Failed:', err);
  });

// ---------- ROUTES ----------

// BOOK NOW API  (saves to MongoDB)
app.post('/api/booking', async (req, res) => {
  try {
    console.log('➡ Received Booking:', req.body);

    const { car_name, car_price, customer_name, email, phone } = req.body;

    if (!car_name || !car_price || !customer_name || !email || !phone) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newBooking = new Booking({
      car_name,
      car_price,
      customer_name,
      email,
      phone,
      booking_status: 'PENDING',
    });

    await newBooking.save();

    return res.status(201).json({
      message: 'Booking saved successfully',
      // you can send id if you want:
      booking_id: newBooking._id,
    });
  } catch (err) {
    console.error('❌ Error saving booking:', err);
    return res.status(500).json({ message: 'MongoDB error while saving booking' });
  }
});

// TEST DRIVE API  (saves to MongoDB)
app.post('/api/test-drive', async (req, res) => {
  try {
    console.log('➡ Received Test Drive Request:', req.body);

    const { car_name, car_price, customer_name, email, phone } = req.body;

    if (!car_name || !car_price || !customer_name || !email || !phone) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newTestDrive = new TestDrive({
      car_name,
      car_price,
      customer_name,
      email,
      phone,
      request_status: 'PENDING',
    });

    await newTestDrive.save();

    return res.status(201).json({
      message: 'Test drive request saved successfully',
      test_drive_id: newTestDrive._id,
    });
  } catch (err) {
    console.error('❌ Error saving test drive:', err);
    return res.status(500).json({ message: 'MongoDB error while saving test drive' });
  }
});

// GENERAL REQUEST (optional)
app.post('/api/request', (req, res) => {
  console.log('➡ General request:', req.body);
  res.status(200).json({ message: 'General request received' });
});

// ---------- START SERVER ----------
app.listen(PORT, () => {
  console.log(`🚗 AutoHub Backend Running → http://localhost:${PORT}`);
});
