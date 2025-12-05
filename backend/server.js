import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
import authRoute from "./routes/authroute.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/test", (req, res) => res.json({ message: "Server is running!" }));

// Connect MongoDBnode testServer.js

connectDB();

// Auth routes
app.use("/api/auth", authRoute);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
