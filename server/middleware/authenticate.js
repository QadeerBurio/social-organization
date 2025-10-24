const jwt = require("jsonwebtoken");
const Users = require("../models/userSchema");
const Ngos = require("../models/ngoSchema");

const authenticate = async (req, res, next) => {
  try {
    // 🔹 1. Get token from cookies or Authorization header
    let token =
      req.cookies.jwt ||
      (req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : req.headers.authorization);

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // 🔹 2. Verify token
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    if (!verified) {
      return res.status(401).json({ message: "Invalid token" });
    }

    // 🔹 3. Find user or NGO
    let rootUser =
      (await Users.findOne({ _id: verified._id, "tokens.token": token }).select("-password")) ||
      (await Ngos.findOne({ _id: verified._id, "tokens.token": token }).select("-password"));

    if (!rootUser) {
      return res.status(401).json({ message: "Token expired or user not found" });
    }

    req.token = token;
    req.rootUser = rootUser;
    req.userID = rootUser._id;

    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    res.status(401).json({ message: "Authentication failed or token expired" });
  }
};

module.exports = authenticate;
