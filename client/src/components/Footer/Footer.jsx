import { useEffect, useState } from "react";
import "./Footer.css";

function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      <footer className="footer">

        <div className="footer-line"></div>

        <div className="container footer-grid">

          {/* Brand */}
          <div className="footer-col brand-col">
            <h3 className="footer-logo">LexFlow</h3>

            <p className="footer-description">
              AI-powered contract operations platform for modern teams.
            </p>

            <div className="social-icons">
              <a href="#" aria-label="Website">
                <div className="icon-circle">🌐</div>
              </a>
              <a href="#" aria-label="X">
                <div className="icon-circle">𝕏</div>
              </a>
              <a href="#" aria-label="LinkedIn">
                <div className="icon-circle">in</div>
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="footer-col">
            <h4>Product</h4>
            <a href="#">Features</a>
            <a href="#">Pricing</a>
            <a href="#">Security</a>
            <a href="#">Integrations</a>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Contact</a>
          </div>

          {/* Newsletter */}
          <div className="footer-col newsletter-col">
            <h4>Stay Updated</h4>
            <p className="newsletter-text">
              Get product updates and insights.
            </p>

            <div className="newsletter">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 LexFlow. Powered by Oto1.
        </div>

      </footer>

      {/* Back To Top Button */}
      {showTop && (
        <button className="back-to-top" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </>
  );
}

export default Footer;