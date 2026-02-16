import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // Replaced alert with UI state
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    try {
      const res = await API.post("/auth/login", { email, password });

      // Store Auth Data
      localStorage.setItem("accessToken", res.data.accessToken);
      // If your backend uses cookies, you don't strictly need this in storage,
      // but it's good for your Postman lessons!
      localStorage.setItem("refreshToken", res.data.refreshToken);
      localStorage.setItem("userInfo", JSON.stringify(res.data.user));

      navigate("/");
    } catch (err) {
      // Use the error message from the backend middleware we updated
      setError(err.response?.data?.message || "Invalid Identity Credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <span className="terminal-prefix">auth_gate@masterstack:~$</span>
          <h2>Verify Identity</h2>
        </div>

        {/* Dynamic Error Message */}
        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-group">
            <label>Developer Email</label>
            <input
              type="email"
              placeholder="admin@stack.com"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Access Key</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Grant Access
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
