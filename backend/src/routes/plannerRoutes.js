const express = require('express');
const router = express.Router();
const plannerController = require('../controllers/plannerController');

router.post('/schedule', plannerController.createSchedule);

module.exports = router;