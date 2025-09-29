
import dotenv from "dotenv";
dotenv.config();   
import express from "express";
import connectCloudinary from "./Config/Cloudinary/cloudinary.js";
import configureExpress from "./Config/express/expressConfig.js";
import indexRouter from "./Routers/index.router.js";


const app =express()
configureExpress(app);
connectCloudinary();

const PORT = 4000;




app.use('/api',indexRouter)
app.get("/", (req, res) => {
  res.send("API is working");
});

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
