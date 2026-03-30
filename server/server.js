// server/server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // This loads the secrets from your .env file

// 1. Initialize the Express application
const app = express();

// 2. Middleware Setup
// CORS allows your React frontend (running on port 5173) to talk to this backend (on port 5000)
app.use(cors()); 
// This allows the server to understand JSON data sent from the frontend
app.use(express.json()); 

// 3. Database Connection
// We connect to MongoDB using the secret URI from the .env file
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Successfully connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// 4. Basic Route for Testing
app.get('/', (req, res) => {
  res.send('Java Learning Platform Backend is Running!');
});


app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/code', require('./routes/codeRoutes'));
app.use('/api/content', require('./routes/contentRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));

// 5. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});