import { Link, useNavigate } from "react-router-dom";
import API from "../api";

const Navbar = () => {
  const navigate = useNavigate();

  // Get user data from localStorage
  const user = JSON.parse(localStorage.getItem("userInfo"));
  const isLoggedIn = !!localStorage.getItem("accessToken");

  const handleLogout = async () => {
    try {
      // Notify backend to clear refresh token cookie
      await API.post("/auth/logout", {
        token: localStorage.getItem("refreshToken"),
      });
    } catch (err) {
      console.error("Logout API call failed", err);
    } finally {
      // Always clear local storage and redirect regardless of API success
      localStorage.clear();
      navigate("/login");
    }
  };

  return (
    <nav className="main-nav">
      <div className="nav-container">
        {/* Left Side: Logo */}
        <Link to="/" className="nav-logo">
          MASTER<span className="highlight">STACK</span>
        </Link>

        {/* Right Side: Auth Logic */}
        <div className="nav-links">
          {isLoggedIn ? (
            <div className="auth-group">
              {/* --- NEW: DASHBOARD LINK --- */}
              <Link
                to="/dashboard"
                className="nav-item"
                style={{ marginRight: "15px" }}
              >
                Dashboard
              </Link>

              <div className="user-info">
                <span className="status-dot"></span>
                <span className="user-name">{user?.name}</span>
                <span className="tier-tag">{user?.tier || "Explorer"}</span>
              </div>

              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-group">
              <Link to="/login" className="nav-item">
                Login
              </Link>
              <Link to="/register" className="btn-nav-primary">
                Join Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
