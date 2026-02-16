import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import "./App.css";
import Syllabus from "./pages/Syllabus";

function App() {
  return (
    <Router>
      <div className="app-main">
        <Navbar />
        <div className="content-area">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/docs" element={<Syllabus />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
