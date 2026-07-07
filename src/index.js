//require('dotenv').config({ path: './.env' })
/*
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import dotenv from "dotenv";
import connectDB from "./db/index.js";
dotenv.config({
    path: "./.env"
});


connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    })
    console.log('server is running on port 8000: ${process.env.PORT}')
})
.catch((error) => {
console.log("MongoDB connection error:", error);
}) */



import dotenv from "dotenv";
import { app } from "./app.js"; // or import app from "./app.js"
import connectDB from "./db/index.js";

dotenv.config({
  path: "./.env",
});

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port ${process.env.PORT || 8000}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });