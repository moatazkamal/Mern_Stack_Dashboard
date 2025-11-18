const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// helper: sign token with id + name
const signToken = (user) =>
  jwt.sign(
    { id: user._id.toString(), name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

// POST /api/v1/register
const register = async (req, res) => {
  const { name, email, password } = req.body;

  // basic validation
  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }
  if (password.length < 6) {
    return res
      .status(400)
      .json({ error: "Password must be at least 6 characters long" });
  }

  // unique email
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    return res.status(400).json({ error: "User already exists" });
  }

  // hash password
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashed
  });

  const token = signToken(user);

  return res.status(201).json({
    message: "User registered successfully",
    user,
    token
  });
};

// POST /api/v1/login
const login = async (req, res) => {
  const { email, password } = req.body;

  // validation
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const token = signToken(user);

  return res.json({
    message: "Login successful",
    user,
    token
  });
};

// GET /api/v1/me  (protected)
const me = async (req, res) => {
  // req.user is set by auth middleware
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json({ user });
};

module.exports = { register, login, me };
