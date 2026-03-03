import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  // --- KEEPING YOUR ORIGINAL STATE ---
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // --- LOGIC TO CHECK AUTH ---
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const userData = JSON.parse(localStorage.getItem("userInfo"));
    if (token) {
      setIsLoggedIn(true);
      setUser(userData);
    }
  }, []);

  const faqs = [
    {
      q: "How is MongoDB integrated?",
      a: "We go deep into Mongoose schemas, Middleware hooks, and visualizing complex relations using MongoDB Compass for local development.",
    },
    {
      q: "What about Postman API Testing?",
      a: "Every module includes a Postman collection. You'll learn environment variables, pre-request scripts, and automated testing for JWT headers.",
    },
    {
      q: "Are the docs really 'attached'?",
      a: "Yes. Our 'Attacked Docs' system means every code block has an associated technical brief, security audit, and testing guide linked to it.",
    },
  ];

  // --- NEW MEMBER VIEW (ONLY SEEN WHEN LOGGED IN) ---
  const MemberView = () => (
    <div className="dashboard-container">
      <div className="dash-header">
        <span className="breadcrumb">
          SYSTEM &gt; ARCHITECT &gt; SESSION_ACTIVE
        </span>
        <h1>
          Welcome back, <span className="highlight">{user?.name}</span>
        </h1>
        <div className="status-row">
          <span className="tier-tag">{user?.tier || "Explorer"}</span>
          <span className="online-indicator">
            <span className="status-dot"></span> Secure Connection
          </span>
        </div>
      </div>

      <section className="roadmap-section">
        <h2 className="section-title">Your Active Mastery Path</h2>
        <div className="roadmap-grid">
          <div className="roadmap-item active">
            <div className="roadmap-dot"></div>
            <div className="roadmap-content">
              <h3>Current: Database & Schema Engineering</h3>
              <p>
                You are currently mastering MongoDB Compass & Mongoose
                validation logic.
              </p>
              <Link
                to="/docs"
                className="btn-nav-primary"
                style={{ marginTop: "15px", display: "inline-block" }}
              >
                Resume Lesson
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  // --- YOUR ORIGINAL CODE (GUEST VIEW) ---
  const GuestView = () => (
    <div className="home-container">
      {/* --- 1. HERO SECTION --- */}
      <section className="hero-section">
        <div className="badge">v1.0.0 MERN Learning Ecosystem 🚀</div>
        <h1 className="hero-title">
          The <span className="highlight">Full-Cycle</span> Mastery Hub
        </h1>
        <p className="hero-subtitle">
          Master the complete workflow: <strong>MongoDB Compass</strong> design,{" "}
          <strong>Postman</strong> API automation, and{" "}
          <strong>JWT Security</strong>. Documentation isn't a side-car; it's
          integrated into every line of code.
        </p>
        <div className="hero-btns">
          <Link to="/register" className="btn btn-primary">
            Start Mastery
          </Link>
          <Link to="/docs" className="btn btn-secondary">
            View Syllabus
          </Link>
        </div>
      </section>

      {/* --- 2. MASTERY PATH (Roadmap) --- */}
      <section className="roadmap-section">
        <h2 className="section-title">The Learning Blueprint</h2>
        <div className="roadmap-grid">
          <div className="roadmap-item active">
            <div className="roadmap-dot"></div>
            <div className="roadmap-content">
              <h3>Phase 1: Database & Schema Engineering</h3>
              <p>
                Setup MongoDB Atlas & Compass. Master Mongoose ODM, data
                validation, and creating relational-style schemas in a NoSQL
                environment.
              </p>
            </div>
          </div>
          <div className="roadmap-item">
            <div className="roadmap-dot"></div>
            <div className="roadmap-content">
              <h3>Phase 2: API Testing with Postman</h3>
              <p>
                Build RESTful controllers. Learn to write Postman tests to
                automate status checks, token verification, and payload
                validation.
              </p>
            </div>
          </div>
          <div className="roadmap-item">
            <div className="roadmap-dot"></div>
            <div className="roadmap-content">
              <h3>Phase 3: Secure Auth & Deployment</h3>
              <p>
                Implement dual-token JWT logic with HttpOnly cookies. Connect
                the frontend with Axios interceptors and deploy with Nginx.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. FEATURE CARDS --- */}
      <section className="knowledge-section">
        <h2 className="section-title">Core Platform Capabilities</h2>
        <div className="info-grid">
          <div className="info-card">
            <span className="card-icon">🍃</span>
            <h3>Compass Deep-Dive</h3>
            <p>
              Go beyond basic CRUD. Learn aggregation pipelines, indexing for
              performance, and real-time document monitoring within MongoDB
              Compass.
            </p>
          </div>
          <div className="info-card">
            <span className="card-icon">🚀</span>
            <h3>Postman Automation</h3>
            <p>
              Automate your backend testing. We teach you how to use Postman
              Environments to switch between Local, Staging, and Production APIs
              instantly.
            </p>
          </div>
          <div className="info-card">
            <span className="card-icon">🛡️</span>
            <h3>Attacked Docs</h3>
            <p>
              Every lesson features 'Attached' documentation. Click any function
              in the hub to see its security risks, test cases, and best
              practices.
            </p>
          </div>
        </div>
      </section>

      {/* --- 4. CODE HUB REVIEW --- */}
      <section className="code-preview">
        <div className="code-window">
          <div className="code-header">
            <div className="dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <span className="file-name">MasterStack/AuthMiddleware.js</span>
          </div>
          <pre>
            <code>{`// Level Up: Verify & Document
const protect = async (req, res, next) => {
  let token = req.cookies.jwt;
  if (!token) throw new Error("Not authorized, no token");
  
  // Attached Doc: See Postman Test #42 for Cookie Validation logic
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(decoded.id).select("-password");
  next();
};`}</code>
          </pre>
        </div>
      </section>

      {/* --- 5. PRICING SECTION --- */}
      <section className="pricing-section">
        <h2 className="section-title">Choose Your Plan</h2>
        <div className="pricing-grid">
          <div className="price-card">
            <h3>Standard Learner</h3>
            <div className="price-amount">
              $0<span className="per-month">/mo</span>
            </div>
            <ul className="price-features">
              <li>✅ Basic MERN Setup</li>
              <li>✅ MongoDB Compass Intro</li>
              <li>✅ Public Docs Access</li>
            </ul>
            <button className="btn btn-secondary">Join Free</button>
          </div>
          <div className="price-card featured">
            <div className="popular-tag">Master Tier</div>
            <h3>Full-Stack Architect</h3>
            <div className="price-amount">
              $24<span className="per-month">/mo</span>
            </div>
            <ul className="price-features">
              <li>✅ Advanced Postman Test Suites</li>
              <li>✅ Complex MongoDB Aggregations</li>
              <li>✅ Private 'Attacked' Docs Access</li>
              <li>✅ 1-on-1 Code Audits</li>
            </ul>
            <button className="btn btn-primary">Go Pro</button>
          </div>
        </div>
      </section>

      {/* --- 6. FAQ SECTION --- */}
      <section className="faq-section">
        <h2 className="faq-header">FAQ'S</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="faq-item"
              onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
            >
              <div className="faq-question-row">
                <span className="faq-text">{faq.q}</span>
                <span className="faq-icon">
                  {activeFAQ === index ? "−" : "+"}
                </span>
              </div>
              <div
                className={`faq-answer-row ${activeFAQ === index ? "show" : ""}`}
              >
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 7. FOOTER --- */}
      <footer className="home-footer">
        <p>
          <span className="status-dot"></span> Full-Stack Learning Console |
          Built with MasterStack Logic
        </p>
      </footer>
    </div>
  );

  // --- FINAL RENDER SWITCH ---
  return (
    <main>
      {isLoggedIn ? <MemberView /> : <GuestView />}
    </main>
  );
};

export default Home;