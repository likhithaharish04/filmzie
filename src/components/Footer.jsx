import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section">
            <h3 className="footer-brand">FILMZIE</h3>
            <p className="footer-tagline">Discover stories worth watching.</p>
          </div>

          {/* Links Section */}
          <div className="footer-section">
            <h4>Navigate</h4>
            <nav className="footer-links">
              <Link to="/" className="footer-link">
                Home
              </Link>
              <Link to="/movies" className="footer-link">
                Movies
              </Link>
              <Link to="/genres" className="footer-link">
                Genres
              </Link>
              <Link to="/languages" className="footer-link">
                Languages
              </Link>
              <Link to="/my-list" className="footer-link">
                My List
              </Link>
            </nav>
          </div>

          {/* Support Section */}
          <div className="footer-section">
            <h4>Support</h4>
            <nav className="footer-links">
              <a href="#privacy" className="footer-link">
                Privacy Policy
              </a>
              <a href="#terms" className="footer-link">
                Terms of Service
              </a>
              <a href="#feedback" className="footer-link">
                Feedback
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} FILMZIE. All rights reserved.
          </p>
          <p className="footer-credit">
            Made with <Heart size={14} className="heart-icon" /> for movie lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
