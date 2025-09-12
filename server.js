// server.js
import express from "express";
import cors from "cors";
import connectDB from "./Config/mogoose/mongodb.js";
import "dotenv/config";
import { authRouter } from "./Routers/auth/auth.router.js";
import cookieParser from "cookie-parser";

const app = express();
const PORT = 4000;

connectDB()
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("Error connecting DB:", err));


app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/user", authRouter);

app.get("/", (req, res) => {
  res.send("API is working");
});
app.post("/test", (req, res) => {
  res.json({ success: true, msg: "API is working" });
});


app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
