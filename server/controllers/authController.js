// server/controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ==========================================
// 1. REGISTER A NEW USER
// ==========================================
exports.register = async (req, res) => {
  try {
    // Extract all THREE fields sent from the React frontend
    const { username, email, password } = req.body;

    // Manual Safety Check
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please fill in all fields (username, email, password)" });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'A user with this email already exists' });
    }

    // Encrypt the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create and save the new user (Matching the exact names Mongoose wants!)
    user = new User({ 
      username: username, 
      email: email, 
      password: hashedPassword 
    });
    
    await user.save();

    // Create a login token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
    res.status(201).json({ token, message: 'User registered successfully!' });
  } catch (error) {
    console.error("REGISTER ERROR DETAILS:", error); 
    res.status(500).json({ message: 'Server error during registration', error: error.message });
  }
};


// ==========================================
// 2. LOGIN AN EXISTING USER
// ==========================================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found. Please register first." });
    }

    // Check if the password matches
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // --- STREAK LOGIC ---
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()); 
    
    if (user.lastLogin) {
      const last = new Date(user.lastLogin);
      const lastLoginDay = new Date(last.getFullYear(), last.getMonth(), last.getDate());
      
      const diffTime = Math.abs(today - lastLoginDay);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

      if (diffDays === 1) {
        user.streak += 1;
      } else if (diffDays > 1) {
        user.streak = 1;
      }
    } else {
      user.streak = 1;
    }

    user.lastLogin = now;
    await user.save(); 

    // Create login token
    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET, 
      { expiresIn: '7d' }
    );

    // Send the user's real stats back
    res.json({ 
      token, 
      user: { 
        username: user.username,
        email: user.email,
        streak: user.streak,
        points: user.points || 0,
        completedCount: user.completedModules ? user.completedModules.length : 0,
        completedModules: user.completedModules || []
      } 
    });

  } catch (error) {
    console.error("LOGIN ERROR DETAILS:", error);
    res.status(500).json({ message: "Server error during login", error: error.message });
  }
};