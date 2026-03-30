// server/models/Content.js
const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  difficulty: { type: String, required: true },
  companyTags: [{ type: String }],
  
  // The deep-dive theory with Markdown and Images
  description: { type: String, required: true },
  
  // The code for the practice workspace
  starterCode: { type: String },

  // --- NEW EXPERT FEATURE: ACTIVE RECALL QUIZZES ---
  quiz: [{
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswerIndex: { type: Number, required: true },
    explanation: { type: String, required: true } // Tells them WHY they were right/wrong
  }]
});

module.exports = mongoose.model('Content', contentSchema);