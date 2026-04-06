const User = require("../model/userMOdel");

const createUser = async (req, res) => {
  const { name, email, password } = req.body;
  const user = await User.create({ name, email, password });
  res.status(201).json(user);
};

const getUsers = async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
};

module.exports = { createUser, getUsers };