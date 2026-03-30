// server/routes/codeRoutes.js
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

router.post('/run', (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.json({ output: "❌ Error: No code provided." });
  }

  // 1. Create a unique folder for this specific run
  const runId = Date.now().toString();
  const tempDir = path.join(__dirname, '../temp', runId);

  // Ensure the base 'temp' folder exists
  const baseTemp = path.join(__dirname, '../temp');
  if (!fs.existsSync(baseTemp)) {
    fs.mkdirSync(baseTemp);
  }
  
  // Make the unique folder for this execution
  fs.mkdirSync(tempDir);

  // 2. Write the exact code to Main.java
  const filePath = path.join(tempDir, 'Main.java');
  fs.writeFileSync(filePath, code);

  // 3. Compile and Run commands
  // We change directory (cd) into the folder, compile Main.java, and run Main
  const command = `cd "${tempDir}" && javac Main.java && java Main`;

  // 4. Execute with a 10-second timeout (Prevents infinite loops like while(true) from crashing your server!)
  exec(command, { timeout: 10000 }, (error, stdout, stderr) => {
    
    // 5. Clean up: Delete the temporary folder and files immediately
    try {
      fs.rmSync(tempDir, { recursive: true, force: true });
    } catch (cleanupErr) {
      console.error("Cleanup failed:", cleanupErr);
    }

    // 6. Send the result back to your React Workspace
    if (error) {
      // If there is a Java syntax error or it times out, send the error message
      if (error.killed) {
        return res.json({ output: "⏳ Error: Execution timed out. Do you have an infinite loop?" });
      }
      return res.json({ output: stderr || error.message });
    }
    
    // Success! Send the console output back to the frontend
    res.json({ output: stdout });
  });
});

module.exports = router;