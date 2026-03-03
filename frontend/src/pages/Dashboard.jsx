import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import './Dashboard.css';
const { data } = await API.get("/auth/me");
console.log("Full Backend Response:", data); // 👈 Ye check kar console mein

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get("/auth/me");
        // Backend sends user in 'data.data' based on your controller
        setProfile(data.data || data.user || data);
      } catch (err) {
        console.error("Dashboard Fetch Error:", err);
        // If the API guard didn't already redirect, we do it here
        localStorage.clear();
        navigate("/login");
      }
    };
    fetchProfile();
  }, [navigate]);

  {/* Dashboard.jsx mein jahan percentage dikhana hai */}

  const handleResume = () => {
    const lastModule =
      profile?.learningProgress?.currentModule || "intro-to-stack";
    navigate(`/modules/${lastModule}`);
  };

  

  if (!profile) {
    return (
      <div
        className="loading-screen"
        style={{ color: "white", textAlign: "center", paddingTop: "100px" }}
      >
        <p>Verifying Architect Credentials...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "100px 20px",
        color: "white",
        minHeight: "100vh",
        background: "#05070a",
      }}
    >
      <h1 style={{ textAlign: "center", fontSize: "2.5rem" }}>
        Architect Dashboard
      </h1>
      <div
        className="feature-card"
        style={{
          maxWidth: "800px",
          margin: "40px auto",
          background: "#0f172a",
          padding: "30px",
          borderRadius: "15px",
          border: "1px solid #1e293b",
        }}
      >
        <div style={{ textAlign: "left" }}>
          <div
            style={{
              borderBottom: "1px solid #334155",
              paddingBottom: "20px",
              marginBottom: "20px",
            }}
          >
            <p>
              <strong>Name:</strong> {profile.name}
            </p>
            <p>
              <strong>Tier:</strong>{" "}
              <span style={{ color: "#818cf8", fontWeight: "bold" }}>
                {profile.tier?.toUpperCase()}
              </span>
            </p>
          </div>

          <div style={{ marginTop: "30px" }}>
            <h3>Your Mastery Progress</h3>
            <div style={{ margin: "20px 0" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span>Overall Curriculum Mastery</span>
                <span>{profile.learningProgress?.totalPercentage || 0}%</span>
              </div>
              <div
                style={{
                  width: "100%",
                  background: "#1e293b",
                  height: "12px",
                  borderRadius: "6px",
                }}
              >
                <div
                  style={{
                    width: `${profile.learningProgress?.totalPercentage || 0}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #4f46e5, #9333ea)",
                    borderRadius: "6px",
                    transition: "width 1s ease-in-out",
                  }}
                ></div>
              </div>
            </div>

            <div
              style={{
                background: "#1e293b",
                padding: "20px",
                borderRadius: "10px",
                marginTop: "30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <p style={{ margin: 0, opacity: 0.7, fontSize: "0.9rem" }}>
                  CURRENT PATH
                </p>
                <h4 style={{ margin: "5px 0", color: "#f8fafc" }}>
                  {profile.learningProgress?.currentModule
                    ?.replace(/-/g, " ")
                    .toUpperCase() || "DATABASE & SCHEMA ENGINEERING"}
                </h4>
              </div>
              <button
                onClick={handleResume}
                className="btn-primary"
                style={{
                  padding: "10px 20px",
                  background: "#4f46e5",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Resume Learning
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
