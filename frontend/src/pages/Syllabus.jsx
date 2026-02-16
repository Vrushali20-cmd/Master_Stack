import React from "react";
import { Link } from "react-router-dom";

const Syllabus = () => {
  const curriculum = [
    {
      module: "01",
      title: "Database Engineering (MongoDB)",
      topics: [
        "BSON vs JSON deep dive",
        "Schema Design & Validation",
        "MongoDB Compass: Aggregation Pipelines",
        "Indexing Strategy for Scale",
      ],
    },
    {
      module: "02",
      title: "API Automation (Postman)",
      topics: [
        "Environment Variables & Scripting",
        "Automated Test Suites",
        "Header & Cookie Validation",
        "API Documentation Auto-gen",
      ],
    },
    {
      module: "03",
      title: "Backend Architecture (Node/Express)",
      topics: [
        "Custom Middleware Patterns",
        "Global Error Handling",
        "Bcrypt Hashing & Salting",
        "MVC Pattern implementation",
      ],
    },
    {
      module: "04",
      title: "Secure Authentication (JWT)",
      topics: [
        "Access vs Refresh Tokens",
        "HttpOnly Cookie Storage",
        "XSS & CSRF Protection",
        "Token Rotation Logic",
      ],
    },
    {
      module: "05",
      title: "Frontend Mastery (React)",
      topics: [
        "Axios Interceptors",
        "Context API State Management",
        "Protected Routes logic",
        "Handling Session Expiry",
      ],
    },
    {
      module: "06",
      title: "Production & Security Audit",
      topics: [
        "Nginx Reverse Proxy",
        "CORS Policy Configuration",
        "Penetration Testing basics",
        "SSL/TLS Deployment",
      ],
    },
  ];

  return (
    <div className="syllabus-container">
      <header className="syllabus-header">
        <Link to="/" className="back-link">
          ← Back to Console
        </Link>
        <h1 className="hero-title">
          MasterStack <span className="highlight">Curriculum</span>
        </h1>
        <p className="hero-subtitle">
          A comprehensive breakdown of the industrial-grade MERN workflow.
        </p>
      </header>

      <div className="syllabus-grid">
        {curriculum.map((item, index) => (
          <div key={index} className="syllabus-card">
            <div className="module-tag">MODULE {item.module}</div>
            <h3>{item.title}</h3>
            <ul className="topic-list">
              {item.topics.map((topic, i) => (
                <li key={i}>• {topic}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="syllabus-cta">
        <h2>Ready to start Phase 1?</h2>
        <Link to="/register" className="btn btn-primary">
          Enroll in Academy
        </Link>
      </section>
    </div>
  );
};

export default Syllabus;
