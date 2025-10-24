const Ngo = require("../models/ngoSchema");
const bcrypt = require("bcryptjs");

// ✅ Register new NGO
exports.registerNgo = async (req, res) => {
  try {
    const { ngoName, email, phone, branches, password, confirmPassword } = req.body;

    if (!ngoName || !email || !phone || !branches || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingNgo = await Ngo.findOne({ email });
    if (existingNgo) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const ngo = new Ngo({
      ngoName,
      email,
      phone,
      branches,
      password,
    });

    await ngo.save();
    const token = await ngo.generateToken();

    res.status(201).json({
      message: "NGO Registered Successfully",
      ngoId: ngo._id,
      token,
    });
  } catch (error) {
    console.error("registerNgo error:", error);
    res.status(500).json({ message: "Registration failed" });
  }
};

// ✅ Get all NGOs (Protected)
exports.getNGO = async (req, res) => {
  try {
    const ngos = await Ngo.find({}).select("-password -tokens");
    if (!ngos.length) {
      return res.status(204).send();
    }
    res.status(200).json(ngos);
  } catch (error) {
    console.error("getNGO error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// ✅ Update NGO
exports.updateNGO = async (req, res) => {
  try {
    const updatedNgo = await Ngo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).select("-password -tokens");

    if (!updatedNgo) {
      return res.status(404).json({ message: "NGO not found" });
    }

    res.status(200).json({ message: "NGO updated successfully", updatedNgo });
  } catch (error) {
    console.error("updateNGO error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
