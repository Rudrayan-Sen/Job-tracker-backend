const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/authController");

// Note: these routes do NOT go through authMiddleware, because a user
// obviously doesn't have a token yet before they've logged in.
router.post("/signup", signup);
router.post("/login", login);

module.exports = router;
