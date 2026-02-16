const express = require("express");
const router = express.Router();
const { getUsers } = require("../controllers/userController.js");

// Ab ye clean hai
router.get("/", getUsers); 

module.exports = router;