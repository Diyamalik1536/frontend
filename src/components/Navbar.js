import "./Navbar.css";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo-section">
       
        <h2>Campus Lost & Found</h2>
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/report-lost">Report Lost</Link>
        </li>

        <li>
          <Link to="/report-found">Report Found</Link>
        </li>

        <li>
          <Link to="/signup" className="signup-btn">
            Sign Up
          </Link>
        </li>

        <li>
          <Link to="/login" className="login-btn">
            Login
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;