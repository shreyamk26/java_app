// server/routes/aiRoutes.js
const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

router.post('/ask', async (req, res) => {
  try {
    const { question, currentTopic } = req.body;

    // 🔍 X-RAY CHECK 1: Did the .env file load correctly?
    if (!process.env.GEMINI_API_KEY) {
       return res.json({ 
         answer: "❌ DEBUG ERROR: Your backend cannot find the GEMINI_API_KEY! \n\nCheck these two things:\n1. Is your `.env` file inside the `server` folder (not the client folder)?\n2. Did you spell it exactly `GEMINI_API_KEY=` with no spaces?" 
       });
    }

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      You are an expert, friendly Java programming tutor. 
      The student is currently on the module: "${currentTopic}".
      The student asks: "${question}"
      Keep it under 3 paragraphs and use Markdown for code.
    `;

    // Try to get the answer
    const result = await model.generateContent(prompt);
    const answer = result.response.text();

    res.json({ answer: answer });

  } catch (error) {
    console.error("AI TUTOR ERROR:", error);
    // 🔍 X-RAY CHECK 2: Send the EXACT Google error to the React frontend
    res.json({ answer: "❌ GOOGLE API ERROR: " + error.message });
  }
});

module.exports = router;