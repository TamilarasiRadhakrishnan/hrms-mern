import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("HRMS Backend Running Successfully");
});

// Connect DB and start server
connectDB();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
