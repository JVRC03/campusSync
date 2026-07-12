const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const EmployeeModel = require('./models/Employee');
const EventModel = require('./models/Event');

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/campussyncDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

/* ================= REGISTER ================= */
app.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  // ✅ domain check
  if (!email.endsWith("@vrsec.ac.in")) {
    return res.json({ status: "Only @vrsec.ac.in emails allowed" });
  }

  try {
    // ✅ check existing user
    const existingUser = await EmployeeModel.findOne({ email });

    if (existingUser) {
      return res.json({ status: "User already exists" });
    }

    // ✅ create user
    await EmployeeModel.create({
      name,
      email,
      password,
      count: 0,
      events: []
    });

    res.json({ status: "success" });

  } catch (err) {
    res.json({ status: "error" });
  }
});

/* ================= LOGIN ================= */
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await EmployeeModel.findOne({ email });

    if (!user) {
      return res.json({ status: "user not found" });
    }

    if (user.password !== password) {
      return res.json({ status: "wrong password" });
    }

    res.json({
      status: "success",
      name: user.name,
      email: user.email,
      count: user.count
    });

  } catch (err) {
    res.json({ status: "error" });
  }
});

/* ================= INCREASE COUNT ================= */
app.post('/increase', async (req, res) => {
  const { email } = req.body;

  try {
    const user = await EmployeeModel.findOneAndUpdate(
      { email },
      { $inc: { count: 1 } },
      { new: true }
    );

    res.json({ count: user.count });

  } catch (err) {
    res.json({ error: err });
  }
});

/* ================= ADD EVENT ================= */
app.post('/addEvent', async (req, res) => {
  const { email, event } = req.body;

  try {
    await EventModel.create({
      ...event,
      createdBy: email
    });

    const allEvents = await EventModel.find().sort({ createdAt: -1 });

    res.json(allEvents);

  } catch (err) {
    res.json(err);
  }
});

/* ================= GET EVENTS ================= */
app.get('/getEvents', async (req, res) => {
  try {
    const events = await EventModel.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (err) {
    res.json(err);
  }
});

/* ================= SERVER ================= */
app.listen(3001, () => {
  console.log("Server running on port 3001");
});