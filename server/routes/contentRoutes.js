// server/routes/contentRoutes.js
const express = require('express');
const router = express.Router();
const { getAllContent, seedDatabase } = require('../controllers/contentController');

// Route to get all problems
router.get('/', getAllContent);

// Temporary route to inject the sample data
router.get('/seed', seedDatabase);

module.exports = router;