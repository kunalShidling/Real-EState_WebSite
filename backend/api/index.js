import express from "express";
import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();
// mongoose.connect(process.env.DBURL)

// const mongoose = require('mongoose');

// Replace 'your_mongodb_uri' with your actual MongoDB URI
mongoose.connect('mongodb+srv://shreezvevoo:9enIfMqRJszkkqFj@realestate-cluster.s9tjvx4.mongodb.net/?retryWrites=true&w=majority', {
  // useNewUrlParser: true,
  // useUnifiedTopology: true
})
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });



const app = express();

app.listen(3000, () => console.log("Server Running on port 3000"));
