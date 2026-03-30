// server/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Route to mark a module as complete and award points
router.post('/complete-module', async (req, res) => {
  const { email, moduleId } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check if they already completed this module so they don't farm infinite points!
    if (!user.completedModules.includes(moduleId)) {
      user.completedModules.push(moduleId);
      user.points += 10; // Award 10 points for completion!
      await user.save();
    }

    // Send back the updated stats
    res.status(200).json({ 
      message: "Progress saved!",
      user: {
        username: user.username,
        streak: user.streak,
        points: user.points,
        completedCount: user.completedModules.length,
        completedModules: user.completedModules
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Error saving progress", error: error.message });
  }
});

module.exports = router;