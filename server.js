
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("DB Connected");
  })
  .catch((err) => {
    console.log("DB Error:", err.message);
  });

// Admin Schema
const adminSchema = mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const admin = mongoose.model("admin", adminSchema);

// Category Schema
const categorySchema = mongoose.Schema({
  categoryname: {
    type: String,
    required: true,
  },
  img: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const Category = mongoose.model("Category", categorySchema);

// Demo Admin
const demo = {
  username: "Dhara",
  email: "bambhaniya1411@gmail.com",
  password: "1234",
};

// Create Admin API
app.get("/create-admin", async (req, res) => {
  try {
    const hashPassword = await bcrypt.hash(demo.password, 10);

    await admin.create({
      ...demo,
      password: hashPassword,
    });

    res.json({
      msg: "Admin Created",
    });
  } catch (error) {
    res.status(500).json({
      msg: "Admin Creation Error",
      error: error.message,
    });
  }
});

// Add Category API
app.get("/add-cart", async (req, res) => {
  try {
    await Category.create({
      categoryname: "Laptop",
      img: "https://m.media-amazon.com/images/I/510uTHyDqGL.jpg",
      description: "Mobile,Laptop",
    });

    res.json({
      msg: "Category Created",
    });
  } catch (error) {
    res.status(500).json({
      msg: "Category Error",
      error: error.message,
    });
  }
});

// Get All Categories API
app.get("/all-cart", async (req, res) => {
  try {
    const categories = await Category.find();

    res.status(200).json({
      msg: "All Categories",
      categories,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Error Fetching Categories",
      error: error.message,
    });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Running on port ${PORT}`);
});
