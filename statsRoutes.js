const express = require('express');
const statsController = require('./statsController');

// 1. Initialize the Express Router object
const router = express.Router(); 

// 2. Define the route using the router object
router.get('/durations', statsController.getDurations);

// 3. EXPORT THE ROUTER OBJECT
module.exports = router;