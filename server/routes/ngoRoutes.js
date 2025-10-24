const express = require("express");
const router = express.Router();
const ngoController = require("../controllers/ngoController");
const authenticate = require("../middleware/authenticate");

// ✅ NGO Routes
router.post("/register", ngoController.registerNgo);
router.get("/get", authenticate, ngoController.getNGO);
router.put("/:id", authenticate, ngoController.updateNGO);

module.exports = router;
