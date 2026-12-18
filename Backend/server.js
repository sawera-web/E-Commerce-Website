//express import
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "SB Handmade Backend is running!"
    });
});

// API routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found."
    });
});

// Connect MongoDB and start server
async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error(
                "MONGODB_URI .env file mein nahi mila."
            );
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected successfully!");

        const PORT = process.env.PORT || 5500;

        app.listen(PORT, () => {
            console.log(
                `SB Handmade Backend running at http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Server could not start:",
            error.message
        );

        process.exit(1);
    }
}

startServer();


