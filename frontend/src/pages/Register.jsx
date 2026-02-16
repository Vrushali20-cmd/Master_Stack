import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData,
      );
      localStorage.setItem("token", res.data.accessToken);
      localStorage.setItem("userInfo", JSON.stringify(res.data.user));
      navigate("/"); // Send them home to see their progress
    } catch (err) {
      setError(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <span className="terminal-prefix">admin@masterstack:~$</span>
          <h2>Initialize Identity</h2>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label>Developer Name</label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>
          <div className="input-group">
            <label>Secure Email</label>
            <input
              type="email"
              placeholder="dev@stack.com"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>
          <div className="input-group">
            <label>Access Key (Password)</label>
            <input
              type="password"
              placeholder="••••••••"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Create Profile
          </button>
        </form>
        <p className="auth-footer">
          Already verified? <Link to="/login">Request Access</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
