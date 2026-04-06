const express = require("express");
const { createUser, getUsers } = require("../controller/userController");

const router = express.Router();

router.post("/createUser", createUser);
router.get("/getUsers", getUsers);

module.exports = router;