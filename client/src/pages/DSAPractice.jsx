// client/src/pages/DSAPractice.jsx
import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { useTheme } from '../context/ThemeContext'; // 1. Import your global theme!

const DSAPractice = () => {
  const { isDarkMode } = useTheme(); // 2. Grab the current theme state
  const [problems, setProblems] = useState([]);
  const [currentProblem, setCurrentProblem] = useState(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('Click "Run Code" to see output here...');
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const response = await axios.get('https://java-app-fqlp.onrender.com/api/content');
        setProblems(response.data);
        if (response.data.length > 0) {
          setCurrentProblem(response.data[0]);
          setCode(response.data[0].starterCode);
        }
      } catch (error) {
        console.error("Error fetching problems:", error);
      }
    };
    fetchProblems();
  }, []);

  const handleProblemChange = (e) => {
    const selectedProblemId = e.target.value;
    const selected = problems.find(p => p._id === selectedProblemId);
    if (selected) {
      setCurrentProblem(selected);
      setCode(selected.starterCode);
      setOutput('Click "Run Code" to see output here...');
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput("Compiling and running securely on server...");
    try {
      const response = await axios.post('https://java-app-fqlp.onrender.com/api/code/run', { code });
      setOutput(response.data.output);
    } catch (error) {
      setOutput(error.response?.data?.output || error.message || "Network Error");
    } finally {
      setIsRunning(false);
    }
  };

  if (!currentProblem) {
    return <div className="theme-text-main" style={{ padding: '50px', textAlign: 'center' }}>Loading Workspace...</div>;
  }

  return (
    <div style={{ display: 'flex', height: '85vh', gap: '20px', marginTop: '10px' }}>
      
      {/* LEFT SIDE: Dynamic Problem Description */}
      {/* 3. Replaced inline colors with our centralized utility classes */}
      <div className="theme-bg-card theme-border" style={{ flex: 1, padding: '20px', borderRadius: '8px', overflowY: 'auto' }}>
        
        <select 
          onChange={handleProblemChange} 
          className="theme-bg-main theme-text-main theme-border"
          style={{ width: '100%', padding: '10px', marginBottom: '20px', borderRadius: '4px', fontSize: '16px', outline: 'none' }}
        >
          {problems.map((prob) => (
            <option key={prob._id} value={prob._id}>
              {prob.title} ({prob.difficulty})
            </option>
          ))}
        </select>

        <h2 className="theme-text-success" style={{ marginTop: 0 }}>Problem: {currentProblem.title}</h2>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <span style={{ backgroundColor: currentProblem.difficulty === 'Easy' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 152, 0, 0.1)', color: currentProblem.difficulty === 'Easy' ? 'var(--success)' : 'var(--warning)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
            {currentProblem.difficulty}
          </span>
          
          {currentProblem.companyTags.map(tag => (
            <span key={tag} style={{ backgroundColor: 'rgba(0, 123, 255, 0.1)', color: 'var(--accent)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
              {tag}
            </span>
          ))}
        </div>
        
        {/* Render description properly using ReactMarkdown so headers/lists look good */}
        <div className="theme-text-secondary" style={{ lineHeight: '1.6' }}>
          <ReactMarkdown>{currentProblem.description}</ReactMarkdown>
        </div>
      </div>

      {/* RIGHT SIDE: Code Editor & Terminal */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div className="theme-border" style={{ flex: 2, borderRadius: '8px', overflow: 'hidden' }}>
          <Editor
            height="100%"
            language="java"
            // 4. THE MAGIC: Editor switches themes automatically!
            theme={isDarkMode ? "vs-dark" : "light"} 
            value={code}
            onChange={(value) => setCode(value)}
            options={{ fontSize: 16, minimap: { enabled: false }, padding: { top: 15 } }}
          />
        </div>

        <div className="theme-bg-sidebar theme-border" style={{ flex: 1, borderRadius: '8px', display: 'flex', flexDirection: 'column' }}>
          <div className="theme-border-bottom" style={{ padding: '10px 15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong className="theme-text-muted">Console Output</strong>
            <button 
              onClick={handleRunCode}
              disabled={isRunning}
              className="btn-success"
              style={{ padding: '6px 15px', cursor: isRunning ? 'not-allowed' : 'pointer', opacity: isRunning ? 0.7 : 1 }}
            >
              {isRunning ? 'Running...' : '▶ Run Code'}
            </button>
          </div>
          
          <div style={{ padding: '15px', fontFamily: 'monospace', color: 'var(--success)', whiteSpace: 'pre-wrap', overflowY: 'auto' }}>
            {output}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DSAPractice;