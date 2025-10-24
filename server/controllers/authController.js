const bcrypt = require("bcryptjs");
const Users = require("../models/userSchema");

exports.register = async (req, res) => {
  try {
    const { fullname, email, phone, address, password, confirmPassword } = req.body;

    if (!fullname || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existing = await Users.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already registered" });

    const newUser = new Users({ fullname, email, phone, address, password });
    const created = await newUser.save();

    res.status(201).json({ message: "Volunteer Registered", userId: created._id });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Registration failed" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).json({ message: "Missing credentials" });

    const user = await Users.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

    const token = await user.generateToken();

    // ✅ Set token in cookie
    res.cookie("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(200).json({ message: "LoggedIn", token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed" });
  }
};

exports.logout = async (req, res) => {
  try {
    res.clearCookie("jwt", { path: "/" });
    res.status(200).json({ message: "User Logged Out" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ message: "Logout failed" });
  }
};
