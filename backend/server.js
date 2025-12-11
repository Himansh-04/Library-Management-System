import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import paymentRoutes from "./routes/paymentRoutes.js";

// Routes
import memberRoutes from "./routes/memberRoutes.js";
// import paymentRoutes from "./routes/paymentRoutes.js";  // (we will add this soon)
import testRoutes from "./routes/testRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/test", testRoutes);
app.use("/api/members", memberRoutes);

app.use("/api/payments", paymentRoutes);
app.use("/api/dashboard", dashboardRoutes);

// app.use("/api/payments", paymentRoutes); // (we will enable this soon)

app.get("/", (req, res) => {
  res.send("Library Management API is running...");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
