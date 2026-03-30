// server/controllers/codeController.js
const axios = require('axios');

exports.runJavaCode = async (req, res) => {
  try {
    const { code } = req.body;

    // Send the code to JDoodle's secure API using your credentials
    const response = await axios.post('https://api.jdoodle.com/v1/execute', {
      clientId: process.env.JDOODLE_CLIENT_ID,
      clientSecret: process.env.JDOODLE_CLIENT_SECRET,
      script: code,
      language: 'java',
      versionIndex: '4' // '4' is JDoodle's internal code for Java JDK 17
    });

    // JDoodle returns the output directly in the response data
    if (response.data.error) {
      // If there was an API error or rate limit
      res.status(400).json({ success: false, output: response.data.error });
    } else {
      // Send the Java compilation output back to the React frontend
      res.status(200).json({ success: true, output: response.data.output });
    }

  } catch (error) {
    console.error("CODE EXECUTION ERROR:", error.response?.data || error.message);
    res.status(500).json({ success: false, output: "Server Error: Could not execute code." });
  }
};