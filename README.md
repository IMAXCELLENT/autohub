AutoHub – Car Dealership Backend

AutoHub is a Node.js and Express backend application for a car dealership platform. It allows users to book cars and request test drives. All data is stored in MongoDB using Mongoose.

Project Overview

This project provides RESTful API endpoints for handling car bookings and test drive requests. It also serves static frontend files through Express.

Tech Stack
Node.js
Express.js
MongoDB
Mongoose
CORS
Features
Car booking API
Test drive request API
MongoDB integration
REST API structure
Static file serving
JSON request handling
CORS enabled

Project Structure-
autohub/
│
├── server.js
├── package.json
├── package-lock.json
├── models/
│   ├── Booking.js
│   └── TestDrive.js
└── public/

Installation and Setup
1. Clone the repository
git clone https://github.com/IMAXCELLENT/autohub.git
cd autohub

2. Install dependencies
npm install

3. Start MongoDB
Make sure MongoDB is running locally.
Default database used:auto_hub

4. Run the server
npm start

The server will run at:
http://localhost:5000

API Endpoints
Book a Car

POST /api/booking

Example request body:
{
  "car_name": "BMW X5",
  "car_price": 50000,
  "customer_name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890"
}

Request a Test Drive
POST /api/test-drive
Example request body:
{
  "car_name": "Audi A6",
  "car_price": 45000,
  "customer_name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "9876543210"
}


Future Improvements

Add authentication (JWT)
Add admin dashboard
Add booking status update endpoint
Use environment variables for configuration
Deploy backend to cloud platform


Author
IMAXCELLENT
