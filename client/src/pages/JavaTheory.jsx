// client/src/pages/JavaTheory.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';

const JavaTheory = () => {
  const [topics, setTopics] = useState([]);
  const [activeTopic, setActiveTopic] = useState(null);
  const [question, setQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  
  // Quiz States
  const [showQuiz, setShowQuiz] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await axios.get('https://java-app-fqlp.onrender.com/api/content');
        const theoryTopics = response.data.filter(item => item.category !== 'DSA');
        theoryTopics.sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }));
        
        const savedUserStr = localStorage.getItem('userStats');
        let completedIds = [];
        if (savedUserStr) {
           completedIds = JSON.parse(savedUserStr).completedModules || [];
        }

        const topicsWithProgress = theoryTopics.map(t => ({
           ...t, completed: completedIds.includes(t._id)
        }));

        setTopics(topicsWithProgress);
        if (topicsWithProgress.length > 0) setActiveTopic(topicsWithProgress[0]);
      } catch (error) {
        console.error("Error fetching concepts:", error);
      }
    };
    fetchContent();
  }, []);

  const handleTopicChange = (topic) => {
    setActiveTopic(topic); 
    setAiResponse(''); 
    setShowQuiz(false); 
    setUserAnswers({}); 
    setQuizSubmitted(false);
  };

  // --- RESTORED QUIZ FUNCTIONS ---
  const handleOptionSelect = (questionIndex, optionIndex) => {
    if (quizSubmitted) return; 
    setUserAnswers({ ...userAnswers, [questionIndex]: optionIndex });
  };

  const handleQuizSubmit = async () => {
    setQuizSubmitted(true);
    let isPerfect = true;
    activeTopic.quiz.forEach((q, index) => {
      if (userAnswers[index] !== q.correctAnswerIndex) isPerfect = false;
    });

    if (isPerfect && !activeTopic.completed) {
      await saveProgressToDatabase();
    }
  };

  const saveProgressToDatabase = async () => {
    try {
      const savedUserStr = localStorage.getItem('userStats');
      if (!savedUserStr) return;
      const savedUser = JSON.parse(savedUserStr);

      const response = await axios.post('https://java-app-fqlp.onrender.com/api/users/complete-module', {
        email: savedUser.email, 
        moduleId: activeTopic._id
      });

      const updatedUser = {
        ...savedUser,
        points: response.data.user.points,
        completedCount: response.data.user.completedCount,
        completedModules: response.data.user.completedModules
      };
      localStorage.setItem('userStats', JSON.stringify(updatedUser));

      setActiveTopic({ ...activeTopic, completed: true });
      setTopics(topics.map(t => t._id === activeTopic._id ? { ...t, completed: true } : t));

    } catch (error) {
      console.error("Failed to save progress", error);
    }
  };

  const handleAskDoubt = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setIsAsking(true);
    setAiResponse(''); 
    
    try {
      const response = await axios.post('https://java-app-fqlp.onrender.com/api/ai/ask', {
        question: question,
        currentTopic: activeTopic.title
      });
      setAiResponse(response.data.answer);
    } catch (error) {
      setAiResponse("❌ Error connecting to the AI Tutor.");
    } finally {
      setIsAsking(false);
    }
  };

  if (!activeTopic) return <div className="theme-bg-main theme-text-main" style={{ padding: '50px', height: '100vh' }}>Loading Masterclass...</div>;

  return (
    <div className="theme-bg-main theme-border" style={{ display: 'flex', height: '85vh', marginTop: '10px', borderRadius: '8px', overflow: 'hidden', transition: 'all 0.3s ease' }}>
      
      {/* ================= LEFT SIDEBAR ================= */}
      <div className="theme-bg-sidebar theme-border-right" style={{ width: '280px', overflowY: 'auto', transition: 'all 0.3s ease' }}>
        <h3 className="theme-text-muted theme-border-bottom" style={{ padding: '20px 15px', margin: 0 }}>📚 The Curriculum</h3>
        <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
          {topics.map(topic => (
            <li 
              key={topic._id} 
              onClick={() => handleTopicChange(topic)}
              className="theme-border-bottom"
              style={{ 
                padding: '15px', cursor: 'pointer',
                backgroundColor: activeTopic._id === topic._id ? 'var(--active-highlight)' : 'transparent',
                color: activeTopic._id === topic._id ? 'var(--success)' : 'var(--text-secondary)',
                fontWeight: activeTopic._id === topic._id ? 'bold' : 'normal',
                display: 'flex', justifyContent: 'space-between', transition: 'all 0.2s ease'
              }}
            >
              <span style={{ fontSize: '14px' }}>{topic.title}</span>
              {topic.completed && <span className="theme-text-success">✓</span>}
            </li>
          ))}
        </ul>
      </div>

      {/* ================= CENTER CONTENT ================= */}
      <div className="theme-bg-main" style={{ flex: 1, padding: '40px', overflowY: 'auto', transition: 'all 0.3s ease' }}>
        
        <div className="theme-border-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', marginBottom: '20px' }}>
          <h1 className="theme-text-main" style={{ margin: 0 }}>{activeTopic.title}</h1>
          <button onClick={() => navigate('/practice', { state: { selectedProblemId: activeTopic._id } })} className="btn-primary">
            👨‍💻 Practice Code
          </button>
        </div>

        <div className="theme-text-secondary" style={{ fontSize: '16px', lineHeight: '1.8', marginBottom: '40px' }}>
          <ReactMarkdown>{activeTopic.description}</ReactMarkdown>
        </div>

        {/* --- RESTORED QUIZ SECTION --- */}
        {showQuiz && activeTopic.quiz && activeTopic.quiz.length > 0 && (
          <div className="theme-bg-card theme-border" style={{ padding: '30px', borderRadius: '8px', borderColor: 'var(--success)', marginBottom: '40px', transition: 'all 0.3s ease' }}>
            <h2 className="theme-text-success" style={{ margin: '0 0 20px 0' }}>📝 Knowledge Check</h2>
            
            {activeTopic.quiz.map((q, qIndex) => (
              <div key={qIndex} style={{ marginBottom: '30px' }}>
                <p className="theme-text-main" style={{ fontWeight: 'bold', fontSize: '16px' }}>{qIndex + 1}. {q.question}</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                  {q.options.map((opt, oIndex) => {
                    const isSelected = userAnswers[qIndex] === oIndex;
                    let bgColor = isSelected ? 'var(--active-highlight)' : 'var(--bg-main)';
                    let borderColor = isSelected ? 'var(--accent)' : 'var(--border-color)';
                    let textColor = 'var(--text-secondary)';

                    if (quizSubmitted) {
                      if (oIndex === q.correctAnswerIndex) {
                        bgColor = 'rgba(76, 175, 80, 0.2)'; 
                        borderColor = 'var(--success)';
                        textColor = 'var(--text-main)';
                      } else if (isSelected && oIndex !== q.correctAnswerIndex) {
                        bgColor = 'var(--error-bg)';
                        borderColor = 'var(--danger)';
                        textColor = 'var(--text-main)';
                      }
                    }

                    return (
                      <div 
                        key={oIndex}
                        onClick={() => handleOptionSelect(qIndex, oIndex)}
                        style={{ 
                          padding: '12px 15px', borderRadius: '6px', border: `1px solid ${borderColor}`,
                          backgroundColor: bgColor, color: textColor, cursor: quizSubmitted ? 'default' : 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        {opt}
                      </div>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="theme-bg-main theme-text-secondary" style={{ marginTop: '10px', padding: '10px', borderLeft: '3px solid var(--accent)', fontSize: '14px' }}>
                    <strong className="theme-text-main">Explanation:</strong> {q.explanation}
                  </div>
                )}
              </div>
            ))}

            {!quizSubmitted ? (
              <button 
                onClick={handleQuizSubmit} 
                disabled={Object.keys(userAnswers).length !== activeTopic.quiz.length} 
                className={Object.keys(userAnswers).length === activeTopic.quiz.length ? "btn-success" : ""}
                style={{ 
                  width: '100%', padding: '12px', 
                  backgroundColor: Object.keys(userAnswers).length === activeTopic.quiz.length ? 'var(--success)' : 'var(--bg-sidebar)',
                  color: Object.keys(userAnswers).length === activeTopic.quiz.length ? 'white' : 'var(--text-muted)',
                  border: Object.keys(userAnswers).length === activeTopic.quiz.length ? 'none' : '1px solid var(--border-color)',
                  cursor: Object.keys(userAnswers).length === activeTopic.quiz.length ? 'pointer' : 'not-allowed'
                }}
              >
                Submit Answers
              </button>
            ) : (
              <div className="theme-bg-main theme-text-main theme-border" style={{ textAlign: 'center', padding: '15px', borderRadius: '4px', fontWeight: 'bold' }}>
                {Object.keys(userAnswers).every(k => userAnswers[k] === activeTopic.quiz[k].correctAnswerIndex) 
                  ? "✅ Brilliant! You scored 100% and earned 10 points!" 
                  : "❌ You missed a few. Review the explanations, refresh the page, and try again."}
              </div>
            )}
          </div>
        )}

        {/* AI TUTOR */}
        <div className="theme-bg-card theme-border" style={{ padding: '20px', borderRadius: '8px', transition: 'all 0.3s ease' }}>
          <h3 className="theme-text-accent" style={{ marginTop: 0 }}>🤖 Ask your AI Tutor</h3>
          <form onSubmit={handleAskDoubt} style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            {/* The input inherits standard styles from your global CSS! */}
            <input 
              type="text" value={question} onChange={(e) => setQuestion(e.target.value)}
              placeholder={`Confused about ${activeTopic.title}? Ask here...`}
            />
            <button type="submit" disabled={isAsking} className="btn-primary">
              {isAsking ? 'Thinking...' : 'Ask'}
            </button>
          </form>
          {aiResponse && (
            <div className="theme-text-secondary" style={{ marginTop: '20px', padding: '15px', backgroundColor: 'rgba(0, 123, 255, 0.1)', borderLeft: '4px solid var(--accent)', borderRadius: '0 4px 4px 0', lineHeight: '1.6' }}>
              <ReactMarkdown>{aiResponse}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>

      {/* ================= RIGHT SIDEBAR ================= */}
      <div className="theme-bg-sidebar theme-border-left" style={{ width: '220px', padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '25px', transition: 'all 0.3s ease' }}>
        <div>
          <h4 className="theme-text-muted" style={{ margin: '0 0 10px 0', fontSize: '12px', textTransform: 'uppercase' }}>Module Progress</h4>
          <div style={{ backgroundColor: 'var(--border-color)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: activeTopic.completed ? '100%' : '15%', height: '100%', backgroundColor: 'var(--success)', transition: 'width 0.4s ease' }} />
          </div>
          <p style={{ color: activeTopic.completed ? 'var(--success)' : 'var(--text-muted)', margin: '8px 0 0 0', fontSize: '13px', fontWeight: 'bold' }}>
            {activeTopic.completed ? '✓ Mastered' : 'In Progress...'}
          </p>
        </div>

        {/* --- RESTORED BUTTON --- */}
        <button
          onClick={() => {
            if (activeTopic.completed) return;
            if (activeTopic.quiz && activeTopic.quiz.length > 0) {
              setShowQuiz(true); 
              setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 100);
            } else {
              saveProgressToDatabase(); 
            }
          }}
          className={activeTopic.completed ? "btn-success" : "btn-primary"}
          style={{
            padding: '12px 15px',
            opacity: activeTopic.completed ? 0.8 : 1,
            cursor: activeTopic.completed ? 'default' : 'pointer',
            width: '100%'
          }}
        >
          {activeTopic.completed ? '✓ Points Claimed' : (activeTopic.quiz && activeTopic.quiz.length > 0 ? '📝 Take Quiz to Finish' : '🏆 Mark Complete')}
        </button>
      </div>
    </div>
  );
};

export default JavaTheory;