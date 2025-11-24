const asyncHandler = require("express-async-handler");
const {
  registerValidation,
  loginValidation,
} = require("../validator/userValidator");
const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const Joi = require("joi");

//REGISTER
const register = asyncHandler(async (req, res) => {
  const { error, value } = registerValidation.validate(req.body, {
    stripUnknown: true,
  });

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const { email, username, password } = value;

  const emailExists = await User.findOne({ email });

  if (emailExists) {
    return res.status(409).json({ message: "Email already in use" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    email,
    username,
    password: hashedPassword,
  });

  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.status(201).json({ accessToken });
});

//LOGIN
const login = asyncHandler(async (req, res) => {
  const { error, value } = loginValidation.validate(req.body, {
    stripUnknown: true,
  });

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const { email, password } = value;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({ message: "Wrong email or password" });
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    return res.status(401).json({ message: "Wrong email or password" });
  }

  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  return res.status(200).json({ accessToken });
});

//ME

const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);

  if (!user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  res
    .status(200)
    .json({ id: user.id, email: user.email, username: user.username });
});

module.exports = { register, login, me };
