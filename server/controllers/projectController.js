const Projects = require("../models/projectSchema");

// ✅ Create Project
exports.createProject = async (req, res) => {
  try {
    const { projectName, ngo, uploadDate, description, isActive } = req.body;

    if (!projectName || !ngo || !description) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: "Image is required" });
    }

    const newProject = new Projects({
      projectName,
      ngo,
      uploadDate: uploadDate ? new Date(uploadDate) : new Date(),
      description,
      isActive: isActive === "true" || isActive === true,
      image: req.file.buffer,
    });

    const saved = await newProject.save();
    res.status(201).json({ message: "Project created successfully", id: saved._id });
  } catch (error) {
    console.error("createProject error:", error);
    res.status(500).json({ message: "Project creation failed", error: error.message });
  }
};

// ✅ Get All Projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Projects.find({}, "-image"); // exclude image for lighter response
    if (!projects || projects.length === 0) {
      return res.status(204).send();
    }
    res.status(200).json(projects);
  } catch (error) {
    console.error("getProjects error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// ✅ Delete Project
exports.deleteProject = async (req, res) => {
  try {
    const project = await Projects.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("deleteProject error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
