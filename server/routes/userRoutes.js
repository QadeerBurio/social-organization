// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authenticate = require('../middleware/authenticate');

// get all volunteers (protected if you want)
router.get('/', authenticate, userController.getVolunteers);
router.delete('/delete/:id', authenticate, userController.deleteVolunteer);
router.put('/:id', authenticate, userController.updateVolunteer);

module.exports = router;
