const express = require("express");
const cors = require("cors");
// const path = require("path");

const authRoutes = require("./routes/authRoutes");
const donationRoutes = require("./routes/donationRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const ngoRoutes = require("./routes/ngoRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/ngo", ngoRoutes);
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
    res.send("🍽️ Welcome to FoodBridge MERN Backend!");
});

// Health Route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "FoodBridge Backend is running successfully 🚀"
    });
});

module.exports = app;