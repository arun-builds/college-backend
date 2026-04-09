const mongoose = require("mongoose");

const url = "mongodb://localhost:27017/taskm";



const Student = mongoose.model("Student", new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
}));

const Book = mongoose.model("Book", new mongoose.Schema({
  title: String,
  author: String,
  available: Boolean,
}));

const Employee = mongoose.model("Employee", new mongoose.Schema({
  name: String,
  salary: Number,
  department: String,
}));

const Cart = mongoose.model("Cart", new mongoose.Schema({
  userId: String,
  items: [String],
}));

const Course = mongoose.model("Course", new mongoose.Schema({
  name: String,
  price: Number,
  rating: Number,
}));

// Student Database 
async function q1() {
  await Student.deleteMany({});

  
  await Student.create({ name: "Rahul", age: 20, course: "CSE" });
  await Student.insertMany([
    { name: "Amit", age: 17, course: "CSE" },
    { name: "Priya", age: 22, course: "ECE" },
    { name: "Sneha", age: 16, course: "CSE" },
  ]);
  console.log("--- Q1: Student Database ---");


  const cseStudents = await Student.find({ course: "CSE" });
  console.log("CSE Students:", cseStudents);


  await Student.updateOne({ name: "Rahul" }, { $set: { age: 21 } });
  const rahul = await Student.findOne({ name: "Rahul" });
  console.log("Rahul after age update:", rahul);


  const deleteResult = await Student.deleteMany({ age: { $lt: 18 } });
  console.log("Deleted students with age < 18:", deleteResult.deletedCount);

  const remaining = await Student.find();
  console.log("Remaining students:", remaining);
}

//  Q2. Library System 
async function q2() {
  await Book.deleteMany({});

  //
  await Book.create({ title: "DSA", author: "Ayush", available: true });
  await Book.insertMany([
    { title: "DBMS", author: "Navathe", available: true },
    { title: "OS", author: "Galvin", available: false },
    { title: "Networks", author: "Ayush", available: true },
  ]);
  console.log("\n--- Q2: Library System ---");


  const availableBooks = await Book.find({ available: true });
  console.log("Available books:", availableBooks);


  await Book.updateOne({ title: "DSA" }, { $set: { available: false } });
  const dsa = await Book.findOne({ title: "DSA" });
  console.log("DSA after marking unavailable:", dsa);


  const deleteResult = await Book.deleteMany({ author: "Ayush" });
  console.log("Deleted books by Ayush:", deleteResult.deletedCount);

  const remaining = await Book.find();
  console.log("Remaining books:", remaining);
}

//  Q3. Employee Records 
async function q3() {
  await Employee.deleteMany({});

  await Employee.insertMany([
    { name: "Arun", salary: 60000, department: "Engineering" },
    { name: "Neha", salary: 45000, department: "HR" },
    { name: "Raj", salary: 55000, department: "HR" },
    { name: "Pooja", salary: 18000, department: "Intern" },
    { name: "Vikas", salary: 15000, department: "Intern" },
  ]);
  console.log("\n--- Q3: Employee Records ---");


  const highEarners = await Employee.find({ salary: { $gt: 50000 } });
  console.log("Salary > 50000:", highEarners);


  await Employee.updateMany({}, { $inc: { salary: 5000 } });
  const afterRaise = await Employee.find();
  console.log("After 5000 raise:", afterRaise);


  const hrEmployees = await Employee.find({ department: "HR" });
  console.log("HR employees:", hrEmployees);


  const deleteResult = await Employee.deleteMany({ salary: { $lt: 20000 } });
  console.log("Deleted employees with salary < 20000:", deleteResult.deletedCount);

  const remaining = await Employee.find();
  console.log("Remaining employees:", remaining);
}

//  Q4. Shopping Cart 
async function q4() {
  await Cart.deleteMany({});

  const userId = "user123";
  await Cart.create({ userId, items: [] });
  console.log("\n--- Q4: Shopping Cart ---");


  await Cart.updateOne({ userId }, { $push: { items: "Laptop" } });
  console.log("After adding Laptop:", await Cart.findOne({ userId }));


  await Cart.updateOne({ userId }, { $push: { items: "Mouse" } });
  console.log("After adding Mouse:", await Cart.findOne({ userId }));


  await Cart.updateOne({ userId }, { $pull: { items: "Mouse" } });
  console.log("After removing Mouse:", await Cart.findOne({ userId }));


  const userCart = await Cart.findOne({ userId });
  console.log("All items in cart:", userCart.items);
}

  //  Q5. Course Platform 
async function q5() {
  await Course.deleteMany({});

  await Course.insertMany([
    { name: "Node.js", price: 499, rating: 4.5 },
    { name: "React", price: 799, rating: 4.8 },
    { name: "MongoDB", price: 299, rating: 3.9 },
    { name: "Python", price: 599, rating: 4.2 },
    { name: "HTML/CSS", price: 199, rating: 3.5 },
  ]);
  console.log("\n--- Q5: Course Platform ---");

  const topRated = await Course.find({ rating: { $gt: 4 } });
  console.log("Rating > 4:", topRated);

  await Course.updateOne({ name: "MongoDB" }, { $set: { price: 399 } });
  const updated = await Course.findOne({ name: "MongoDB" });
  console.log("MongoDB after price update:", updated);

  const sorted = await Course.find().sort({ price: 1 });
  console.log("Courses sorted by price (low to high):", sorted);

  const namesOnly = await Course.find({}, { name: 1, _id: 0 });
  console.log("Course names only:", namesOnly);
}

// Run All 
async function main() {
  try {
    await mongoose.connect(url);
    console.log("Connected to MongoDB\n");

    await q1();
    await q2();
    await q3();
    await q4();
    await q5();
  } finally {
    await mongoose.disconnect();
    console.log("\nConnection closed");
  }
}

main();
