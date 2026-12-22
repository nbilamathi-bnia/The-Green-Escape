
const express = require("express");
const path = require("path");

const app = express();

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "127.0.0.1";
const NODE_ENV = process.env.NODE_ENV || "development";

// Middleware
app.disable("x-powered-by");
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Frontend directory
const frontendPath = path.join(__dirname, "../frontend/dist");

// Serve frontend files
app.use(express.static(frontendPath));

// Home route
app.get("/", (req, res) => {
    res.redirect("/html/login.html");
});

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "The Green Escape API is working"
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.message);

    const status = err.status === 400 ? 400 : 500;

    res.status(status).json({
        success: false,
        message: status === 400
            ? "Invalid request"
            : "Internal server error"
    });
});

// Start server
app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
    console.log(`Environment: ${NODE_ENV}`);
});
