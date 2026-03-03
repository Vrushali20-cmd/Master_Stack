import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Send registration data to backend
      const { data } = await API.post("/auth/register", formData);

      // 2. Save auth data just like we do in Login
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("userInfo", JSON.stringify(data.user));

      // 3. Welcome the user and redirect to Home/Dashboard
      alert(`Welcome to the Hub, ${data.user.name}!`);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Try again.",
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>
          Initialize <span className="highlight">Architect</span>
        </h2>
        <p className="auth-subtitle">
          Create your credentials to access the syllabus.
        </p>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="dev@masterstack.com"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-auth">
            Register Account
          </button>
        </form>

        <p className="auth-footer">
          Already a member? <Link to="/login">Secure Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
