import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import app from "./app.js";
import cookieparser from "cookie-parser";

dotenv.config();

const port = process.env.PORT || 8000;

app.use(cookieparser());
app.use(cors({}));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "test checked",
  });
});

app.listen(port, () => console.log(`Server is running on port ${port}!`));
