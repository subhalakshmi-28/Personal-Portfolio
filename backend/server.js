const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const projectRoutes = require("./routes/projectRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

app.use(cors());
app.use(express.json());
console.log("Registering Project Routes...");

// Connect MongoDB
connectDB();

// API Routes
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);


app.get("/", (req, res) => {
    res.send("Personal Portfolio Backend is Running!");
});

app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Portfolio API is working successfully!"
    });
});
app.get("/api/check", (req, res) => {
    res.send("Direct Server Route Working!");
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});