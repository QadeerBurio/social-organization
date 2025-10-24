const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authenticate = require("../middleware/authenticate");

// Register, Login, Logout
router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/logout", authController.logout);

// Protected auth check route
router.get("/auth", authenticate, (req, res) => {
  res.status(200).json({ message: "Authorized User", user: req.rootUser });
});

module.exports = router;
