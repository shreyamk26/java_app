// server/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  
  // --- NEW GAMIFICATION FIELDS ---
  points: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastLogin: { type: Date, default: null },
  
  // This will store the IDs of all the problems they successfully run!
  completedModules: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Content' }]
  
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);