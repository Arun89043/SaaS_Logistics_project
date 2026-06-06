require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const startWebhookRetry = require("./utils/webhookRetry");
const cors = require("cors");
const app = express();

// Connect Database
connectDB();

// Start Retry Engine
startWebhookRetry();

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/shipments", require("./routes/shipmentRoutes"));
app.use("/api/track", require("./routes/trackingRoutes"));
app.use("/api/drivers", require("./routes/driverRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/webhooks", require("./routes/webhookRoutes"));
app.use(cors());

// Test Route
app.get("/", (req, res) => {
  res.send("Logistics Project Server Running...");
});

// Port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});