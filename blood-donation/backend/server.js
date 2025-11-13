const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const Donor = require("./models/Donor");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON

// Serve frontend
app.use(express.static(path.join(__dirname, "frontend")));

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend working!" });
});

// Register donor
app.post("/api/donors", async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();
    res.status(201).json({ message: "Donor registered successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving donor" });
  }
});

// Fallback: serve index.html for any other route
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
