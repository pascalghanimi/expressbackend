const express = require("express");
const { register, login, me } = require("../controller/userController");
const validateToken = require("../middleware/validateToken");

const router = express.Router();

//REGISTER
router.post("/register", register);

//LOGIN
router.post("/login", login);

//ME
router.get("/me", validateToken, me);

module.exports = router;
