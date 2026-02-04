const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

// Use __dirname which works inside pkg snapshot filesystem
const publicPath = path.join(__dirname, "public");

// Serve frontend
app.use(express.static(publicPath));

// API
app.get("/api/stats", (req, res) => {
    res.json({
        revenue: 124500,
        orders: 1543,
        visitors: 45200,
        growth: 12.5,
        salesData: [
            12000, 19000, 3000, 5000, 2000, 3000,
            25000, 28000, 28000, 35000, 42000, 48000, 52000
        ],
        visitorsData: [
            500, 800, 1200, 1500, 2000, 2500,
            3000, 3500, 4000, 4500, 5000, 5500
        ]
    });
});

// Default route
app.get("/", (req, res) => {
    res.sendFile(path.join(publicPath, "index.html"));
});

app.listen(port, () => {
    console.log(`Dashboard running at http://localhost:${port}`);
});
