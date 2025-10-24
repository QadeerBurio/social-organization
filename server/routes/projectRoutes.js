const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const authenticate = require("../middleware/authenticate");
const multer = require("multer");

// Store in memory (for now)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Routes
router.post("/", authenticate, upload.single("image"), projectController.createProject);
router.get("/get", projectController.getProjects);
router.delete("/delete/:id", authenticate, projectController.deleteProject);

module.exports = router;
