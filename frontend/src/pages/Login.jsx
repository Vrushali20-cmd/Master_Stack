import { useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 1. Send credentials to backend
      const res = await API.post("/auth/login", { email, password });

      // 2. Store all Auth Data in LocalStorage
      // Use "accessToken" for the interceptor and "userInfo" for App.jsx state
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      localStorage.setItem("userInfo", JSON.stringify(res.data.user));

      // 3. CRITICAL: Force a full page reload to the dashboard
      // This ensures App.jsx re-reads localStorage and initializes the 'user' state
      window.location.href = "/dashboard";
    } catch (err) {
      setLoading(false);
      // Capture the specific error message from your backend middleware
      setError(
        err.response?.data?.message ||
          "Access Denied: Invalid Identity Credentials",
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <span className="terminal-prefix">auth_gate@masterstack:~$</span>
          <h2>Verify Identity</h2>
        </div>

        {/* Show error message if login fails */}
        {error && (
          <div
            className="auth-error"
            style={{
              color: "#ff4b2b",
              marginBottom: "15px",
              fontSize: "0.9rem",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-group">
            <label>Developer Email</label>
            <input
              type="email"
              placeholder="architect@stack.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Access Key</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Grant Access"}
          </button>
        </form>

        <p className="auth-footer">
          New node? <Link to="/register">Initialize Identity</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
