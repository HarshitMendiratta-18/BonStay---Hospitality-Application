const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Helper function to read database
const readDB = () => {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading db.json", err);
    return { users: [], hotels: [], bookings: [] };
  }
};

// Helper function to write database
const writeDB = (data) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Error writing db.json", err);
  }
};

// Helper to resolve booking ID (e.g. B-001 -> id: 2)
const parseBookingId = (paramId) => {
  if (typeof paramId === 'string' && paramId.startsWith('B-')) {
    return parseInt(paramId.substring(2), 10) + 1;
  }
  return parseInt(paramId, 10);
};

// USERS Endpoints
app.get('/users', (req, res) => {
  const db = readDB();
  res.json(db.users);
});

app.post('/users', (req, res) => {
  const db = readDB();
  const newUser = {
    id: db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1,
    name: req.body.name,
    address: req.body.address,
    phoneNo: req.body.phoneNo,
    email: req.body.email,
    password: req.body.password
  };
  db.users.push(newUser);
  writeDB(db);
  res.status(201).json(newUser);
});

// HOTELS Endpoints
app.get('/hotels', (req, res) => {
  const db = readDB();
  res.json(db.hotels);
});

app.get('/hotels/:id', (req, res) => {
  const db = readDB();
  const hotelId = parseInt(req.params.id, 10);
  const hotel = db.hotels.find(h => h.id === hotelId);
  if (hotel) {
    res.json(hotel);
  } else {
    res.status(404).json({ error: "Hotel not found" });
  }
});

app.patch('/hotels/:id', (req, res) => {
  const db = readDB();
  const hotelId = parseInt(req.params.id, 10);
  const hotelIndex = db.hotels.findIndex(h => h.id === hotelId);
  
  if (hotelIndex !== -1) {
    const reviewText = req.body.Reviews || req.body.reviews;
    if (reviewText) {
      if (!db.hotels[hotelIndex].reviews) {
        db.hotels[hotelIndex].reviews = [];
      }
      db.hotels[hotelIndex].reviews.push(reviewText);
      writeDB(db);
      res.json(db.hotels[hotelIndex]);
    } else {
      res.status(400).json({ error: "Reviews text is required" });
    }
  } else {
    res.status(404).json({ error: "Hotel not found" });
  }
});

// BOOKINGS Endpoints
app.get('/bookings', (req, res) => {
  const db = readDB();
  res.json(db.bookings);
});

app.post('/bookings', (req, res) => {
  const db = readDB();
  const newId = db.bookings.length > 0 ? Math.max(...db.bookings.map(b => b.id)) + 1 : 1;
  const newBooking = {
    id: newId,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
    noOfPersons: Number(req.body.noOfPersons),
    noOfRooms: Number(req.body.noOfRooms),
    typeOfRoom: req.body.typeOfRoom,
    hotelName: req.body.hotelName,
    hotelId: Number(req.body.hotelId),
    userId: Number(req.body.userId),
    bookingId: String(newId)
  };
  db.bookings.push(newBooking);
  writeDB(db);
  res.status(201).json(newBooking);
});

app.put('/bookings/:id', (req, res) => {
  const db = readDB();
  const targetId = parseBookingId(req.params.id);
  const bookingIndex = db.bookings.findIndex(b => b.id === targetId);

  if (bookingIndex !== -1) {
    db.bookings[bookingIndex].startDate = req.body.startDate;
    db.bookings[bookingIndex].endDate = req.body.endDate;
    writeDB(db);
    res.json(db.bookings[bookingIndex]);
  } else {
    res.status(404).json({ error: "Booking not found" });
  }
});

app.delete('/bookings/:id', (req, res) => {
  const db = readDB();
  const targetId = parseBookingId(req.params.id);
  const bookingIndex = db.bookings.findIndex(b => b.id === targetId);

  if (bookingIndex !== -1) {
    db.bookings.splice(bookingIndex, 1);
    writeDB(db);
    res.json({ message: "Booking deleted successfully" });
  } else {
    res.status(404).json({ error: "Booking not found" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
