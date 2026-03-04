import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-inner">

        {/* Logo */}
        <Link to="/" className="logo">
          Oto1 <span>LexFlow</span>
        </Link>

        {/* Navigation */}
        <div className="nav-links">
          <a href="#features">Product</a>
          <a href="#pricing">Pricing</a>
          <a href="#">Resources</a>

          <Link to="/signin" className="nav-signin">
            Sign In
          </Link>

          <Link to="/signup" className="nav-cta">
            Start Free
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;