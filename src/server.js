const categoryRoutes = require("./routes/categoryRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/database");

const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
// Route utama
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to KICKNEST API!",
        tagline: "Your Style Starts Here"
    });
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`KICKNEST API running on port ${PORT}`);
});