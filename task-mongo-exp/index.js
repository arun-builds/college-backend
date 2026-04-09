const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./db");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Q1
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  course: { type: String, required: true },
});
const Student = mongoose.model("Student", studentSchema);

// Q2
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
});
const Product = mongoose.model("Product", productSchema);

// Q3
const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"] },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: [true, "Password is required"] },
});
const User = mongoose.model("User", userSchema);

// Q4
const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date },
});

blogSchema.pre("save", function preSave(next) {
  if (!this.createdAt) {
    this.createdAt = new Date();
  }
  next();
});

blogSchema.post("save", function postSave(doc) {
  console.log(`Blog saved successfully: ${doc.title}`);
});

const Blog = mongoose.model("Blog", blogSchema);

// Q1
app.post("/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/students/cse", async (_req, res) => {
  const students = await Student.find({ course: "CSE" });
  res.json(students);
});

app.patch("/students/:id/age", async (req, res) => {
  const { age } = req.body;
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    { $set: { age } },
    { new: true }
  );
  if (!updated) return res.status(404).json({ error: "Student not found" });
  res.json(updated);
});

app.delete("/students/underage", async (_req, res) => {
  const result = await Student.deleteMany({ age: { $lt: 18 } });
  res.json({ deletedCount: result.deletedCount });
});

// Q2
app.patch("/products/increase-price", async (_req, res) => {
  const result = await Product.updateMany({}, { $inc: { price: 100 } });
  res.json({ modifiedCount: result.modifiedCount });
});

app.get("/products/in-stock", async (_req, res) => {
  const products = await Product.find({ stock: { $gt: 0 } });
  res.json(products);
});

app.delete("/products/out-of-stock", async (_req, res) => {
  const result = await Product.deleteMany({ stock: { $lte: 0 } });
  res.json({ deletedCount: result.deletedCount });
});

// Q3
app.post("/users/register", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ message: "User registered", user });
  } catch (err) {
    if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
      return res.status(409).json({ error: "Email already exists" });
    }
    return res.status(400).json({ error: err.message });
  }
});

// Q4
app.post("/blogs", async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json(blog);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

async function startServer() {
  try {
    
      await connectDB();
      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
  } catch (error) {
    console.error("Startup error:", error);
  }
}

startServer().catch((err) => {
  console.error("Startup error:", err);
});
