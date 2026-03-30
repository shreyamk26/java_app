// server/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// When a POST request hits /register, run the register logic
router.post('/register', register);

// When a POST request hits /login, run the login logic
router.post('/login', login);

module.exports = router;