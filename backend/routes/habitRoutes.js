const express = require('express');
const router = express.Router();
const habitController = require('../controllers/habitController');

// Routes ko controller functions se joda gaya hai
router.get('/', habitController.getHabits);
router.post('/', habitController.createHabit);
router.post('/toggle', habitController.toggleLog); 

module.exports = router;
