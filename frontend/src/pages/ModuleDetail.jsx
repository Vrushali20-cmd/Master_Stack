import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api'; 

// 1. Full 6 Modules Data Storage
const modulesContent = {
    "database-101": {
        title: "01: Database Engineering (MongoDB)",
        videoUrl: "https://www.youtube.com/embed/j63pndqf97U", 
        description: "BSON vs JSON deep dive, Schema Design, and Indexing Strategy for Scale.",
        assignment: "Design a User and Post schema with proper references and an index on the 'email' field."
    },
    "api-automation": {
        title: "02: API Automation (Postman)",
        videoUrl: "https://www.youtube.com/embed/VywxIQ2ZXw4", 
        description: "Environment Variables, Automated Test Suites, and API Documentation.",
        assignment: "Create a Postman collection with tests to verify status codes and response body structure."
    },
    "backend-arch": {
        title: "03: Backend Architecture (Node/Express)",
        videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4",
        description: "Custom Middleware Patterns, Global Error Handling, and MVC implementation.",
        assignment: "Setup a global error handling middleware that catches all 404 and 500 errors gracefully."
    },
    "secure-auth": {
        title: "04: Secure Authentication (JWT)",
        videoUrl: "https://www.youtube.com/embed/mbsmsi7l3r4", // Example JWT Video
        description: "Access vs Refresh Tokens, HttpOnly Cookie Storage, and XSS Protection.",
        assignment: "Implement a logic to store JWT in HttpOnly cookies instead of LocalStorage."
    },
    "frontend-mastery": {
        title: "05: Frontend Mastery (React)",
        videoUrl: "https://www.youtube.com/embed/00lxm_doFYw", // Example React Video
        description: "Axios Interceptors, Context API State Management, and Protected Routes.",
        assignment: "Create an Axios Interceptor to automatically attach the JWT token to every request header."
    },
    "production-audit": {
        title: "06: Production & Security Audit",
        videoUrl: "https://www.youtube.com/embed/7YpS5mS_9-k", // Example Security/Nginx Video
        description: "Nginx Reverse Proxy, CORS Policy, and SSL/TLS Deployment.",
        assignment: "Write a basic Nginx configuration file to serve your React build and proxy API requests."
    }
};

const ModuleDetail = () => {
    const { moduleId } = useParams(); 
    const navigate = useNavigate(); 
    const [loading, setLoading] = useState(false);

    // 2. Current module ka data uthana based on URL ID
    const content = modulesContent[moduleId] || {
        title: moduleId?.replace(/-/g, ' ').toUpperCase(),
        description: "Is module ka content jald hi upload hoga...",
        videoUrl: null,
        assignment: "Abhi koi assignment nahi hai."
    };

    const handleMarkAsComplete = async () => {
        setLoading(true);
        try {
            const { data } = await API.post('/progress/update', {
                moduleId: moduleId, 
                lessonId: "lesson-1" 
            });

            if (data.success) {
                alert(`Badhai ho! Level Up hogaya.`);
                navigate('/dashboard'); 
            }
        } catch (err) {
            console.error(err);
            alert("Update failed!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="syllabus-container" style={{ textAlign: 'left', minHeight: '100vh', paddingBottom: '50px' }}>
            <button onClick={() => navigate('/syllabus')} className="back-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                ← Back to Syllabus
            </button>

            <div className="syllabus-header" style={{ textAlign: 'left', marginBottom: '30px' }}>
                <span className="module-tag">MASTERSTACK ACADEMY</span>
                <h1 className="hero-title" style={{ fontSize: '2.5rem', marginTop: '10px' }}>
                    {content.title}
                </h1>
            </div>

            {/* 🎥 Video Player Section */}
            {content.videoUrl ? (
                <div style={{ 
                    width: '100%', 
                    aspectRatio: '16/9', 
                    background: '#000', 
                    borderRadius: '15px', 
                    overflow: 'hidden', 
                    border: '1px solid #1e293b',
                    marginBottom: '30px' 
                }}>
                    <iframe 
                        width="100%" 
                        height="100%" 
                        src={content.videoUrl} 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                </div>
            ) : (
                <div style={{ padding: '50px', background: '#1e293b', borderRadius: '15px', textAlign: 'center', marginBottom: '30px' }}>
                    <p>No video available for this module yet.</p>
                </div>
            )}

            {/* 📝 Content & Assignment Cards */}
            <div style={{ display: 'grid', gap: '20px', marginBottom: '40px' }}>
                <div style={{ background: '#0f172a', padding: '25px', borderRadius: '12px', border: '1px solid #1e293b' }}>
                    <h3 style={{ color: '#6366f1', marginBottom: '10px' }}>Module Overview</h3>
                    <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>{content.description}</p>
                </div>

                <div style={{ background: '#0f172a', padding: '25px', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <h3 style={{ color: '#10b981', marginBottom: '10px' }}>Architect Assignment</h3>
                    <p style={{ color: '#f8fafc' }}>{content.assignment}</p>
                </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '15px' }}>
                <button 
                    onClick={handleMarkAsComplete}
                    disabled={loading}
                    className="btn btn-primary"
                    style={{ flex: 2, padding: '15px' }}
                >
                    {loading ? "Syncing Progress..." : "Mark Module as Completed 🏁"}
                </button>

                <button 
                    onClick={() => navigate('/dashboard')}
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                >
                    Dashboard
                </button>
            </div>
        </div>
    );
};

export default ModuleDetail;