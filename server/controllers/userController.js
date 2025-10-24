// controllers/userController.js
const Users = require('../models/userSchema');

// get all volunteers
exports.getVolunteers = async (req, res) => {
  try {
    const volunteers = await Users.find({}).select('-password -tokens');
    if (!volunteers || volunteers.length === 0) {
      return res.status(204).send();
    }
    res.status(200).json(volunteers);
  } catch (error) {
    console.error('GetVolunteers error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.deleteVolunteer = async (req, res) => {
  try {
    const id = req.params.id;
    const volunteer = await Users.findByIdAndDelete(id);
    if (volunteer) {
      return res.status(200).json({ message: 'Volunteer deleted successfully' });
    } else {
      return res.status(404).json({ message: 'Volunteer not found' });
    }
  } catch (error) {
    console.error('DeleteVolunteer error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.updateVolunteer = async (req, res) => {
  try {
    const updated = await Users.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password -tokens');
    if (updated) {
      return res.status(200).json(updated);
    } else {
      return res.status(404).json({ message: 'Volunteer not found' });
    }
  } catch (error) {
    console.error('UpdateVolunteer error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
