const express = require("express");
const app = express();

const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

app.use(express.json());

connectDB();

app.use("/students", studentRoutes); // localhost:3000/students

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
