import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api"; 

const Syllabus = () => {
  const [completedModules, setCompletedModules] = useState([]);
  const [loading, setLoading] = useState(true);

  const curriculum = [
    {
      id: "database-101",
      module: "01",
      title: "Database Engineering (MongoDB)",
      topics: ["BSON vs JSON deep dive", "Schema Design & Validation", "MongoDB Compass: Aggregation Pipelines", "Indexing Strategy for Scale"],
    },
    {
      id: "api-automation",
      module: "02",
      title: "API Automation (Postman)",
      topics: ["Environment Variables & Scripting", "Automated Test Suites", "Header & Cookie Validation", "API Documentation Auto-gen"],
    },
    {
      id: "backend-arch",
      module: "03",
      title: "Backend Architecture (Node/Express)",
      topics: ["Custom Middleware Patterns", "Global Error Handling", "Bcrypt Hashing & Salting", "MVC Pattern implementation"],
    },
    {
      id: "secure-auth",
      module: "04",
      title: "Secure Authentication (JWT)",
      topics: ["Access vs Refresh Tokens", "HttpOnly Cookie Storage", "XSS & CSRF Protection", "Token Rotation Logic"],
    },
    {
      id: "frontend-mastery",
      module: "05",
      title: "Frontend Mastery (React)",
      topics: ["Axios Interceptors", "Context API State Management", "Protected Routes logic", "Handling Session Expiry"],
    },
    {
      id: "production-audit",
      module: "06",
      title: "Production & Security Audit",
      topics: ["Nginx Reverse Proxy", "CORS Policy Configuration", "Penetration Testing basics", "SSL/TLS Deployment"],
    },
  ];

  // 1. Fetch user progress
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const { data } = await API.get("/progress/me"); 
        console.log("Progress Data from Backend:", data.progress);

        if (data.success && data.progress) {
          setCompletedModules(data.progress); 
        }
      } catch (err) {
        console.error("Error fetching progress", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, []);

  // 🔥 NEW: Reset Progress Function
  const handleReset = async () => {
    if (window.confirm("Bhai, pakka? Teri saari progress zero ho jayegi aur modules wapas lock ho jayenge!")) {
      try {
        const { data } = await API.post('/progress/reset');
        if (data.success) {
          alert("Progress Cleaned! Ab zero se shuru kar.");
          window.location.reload(); // Refresh to update UI
        }
      } catch (err) {
        console.error("Reset Error:", err);
        alert("Reset failed! Check if /progress/reset route exists.");
      }
    }
  };

  if (loading) return <div style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Loading Roadmap...</div>;

  return (
    <div className="syllabus-container">
      <header className="syllabus-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/dashboard" className="back-link">
            ← Back to Dashboard
          </Link>
          
          {/* 🔥 Reset Button in Header */}
          <button 
            onClick={handleReset}
            style={{ 
              background: 'rgba(239, 68, 68, 0.1)', 
              color: '#ef4444', 
              border: '1px solid #ef4444', 
              padding: '5px 12px', 
              borderRadius: '6px', 
              cursor: 'pointer',
              fontSize: '0.8rem'
            }}
          >
            Reset Progress 🔄
          </button>
        </div>

        <h1 className="hero-title" style={{ marginTop: '20px' }}>
          MasterStack <span className="highlight">Curriculum</span>
        </h1>
        <p className="hero-subtitle">
          Complete modules in sequence to unlock advanced industrial workflows.
        </p>
      </header>

      <div className="syllabus-grid">
        {curriculum.map((item, index) => {
          const isFinished = completedModules.includes(item.id);
          const isLocked = index > 0 && !completedModules.includes(curriculum[index - 1].id);

          return (
            <div 
              key={index} 
              className="syllabus-card" 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'space-between',
                opacity: isLocked ? 0.5 : 1,
                filter: isLocked ? 'grayscale(1)' : 'none',
                pointerEvents: isLocked ? 'none' : 'auto',
                transition: '0.3s ease',
                border: isFinished ? '1px solid #10b981' : '1px solid #1e293b'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="module-tag">MODULE {item.module}</div>
                    {isFinished && <span style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: 'bold' }}>✅ DONE</span>}
                    {isLocked && <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>🔒 LOCKED</span>}
                </div>
                
                <h3>{item.title}</h3>
                <ul className="topic-list">
                  {item.topics.map((topic, i) => (
                    <li key={i}>• {topic}</li>
                  ))}
                </ul>
              </div>
              
              {isLocked ? (
                <button 
                  className="btn btn-secondary" 
                  disabled 
                  style={{ marginTop: '20px', cursor: 'not-allowed', width: '100%' }}
                >
                  Complete Prev. Module
                </button>
              ) : (
                <Link 
                  to={`/module/${item.id}`} 
                  className="btn btn-primary" 
                  style={{ 
                    marginTop: '20px', 
                    textAlign: 'center', 
                    fontSize: '0.85rem', 
                    padding: '10px',
                    backgroundColor: isFinished ? '#065f46' : '' 
                  }}
                >
                  {isFinished ? "Review Module" : "Start Learning"}
                </Link>
              )}
            </div>
          );
        })}
      </div>

      <section className="syllabus-cta">
        <h2>Ready for the next challenge?</h2>
        <Link to="/dashboard" className="btn btn-primary">
          Check My Mastery Bar
        </Link>
      </section>
    </div>
  );
};

export default Syllabus;