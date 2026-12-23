
const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getProfile,
  logoutUser,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Signup API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Protected Dashboard/Profile API
router.get("/profile", protect, getProfile);

// Protected Logout API
router.post("/logout", protect, logoutUser);

module.exports = router;
