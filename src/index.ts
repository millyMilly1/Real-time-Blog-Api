import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import { connectDB } from "./config/db";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Blog API is running smoothly no issue 🚀");
});

connectDB();
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
