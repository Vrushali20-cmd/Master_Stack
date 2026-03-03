import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Syllabus from "./pages/Syllabus";
import Dashboard from "./pages/Dashboard";
import "./App.css";
import ModuleDetail from './pages/ModuleDetail';

function App() {
  // 1. Set up reactive state for the user
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("userInfo");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // 2. Effect to listen for changes (useful if login happens in a different component)
  useEffect(() => {
    const syncAuth = () => {
      const savedUser = localStorage.getItem("userInfo");
      setUser(savedUser ? JSON.parse(savedUser) : null);
    };

    // Listen for custom events or manual triggers if necessary
    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, []);

  return (
    <Router>
      <div className="app-main">
        {/* Pass user to Navbar so it knows whether to show Dashboard/Logout */}
        <Navbar user={user} />

        <div className="content-area">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/docs" element={<Syllabus />} />
            <Route path="/module/:moduleId" element={<ModuleDetail />} />

            {/* Protected Route: Redirects to login if user is null */}
            <Route
              path="/dashboard"
              element={user ? <Dashboard /> : <Navigate to="/login" />}
            />

            {/* Catch-all: Redirect unknown paths to Home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
