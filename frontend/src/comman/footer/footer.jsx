import "./footer.css";
import logo from "../../assets/images/logo.png";

export default function Footer() {
  return (
    <>
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-section">
          <img src={logo} alt="ZEST Logo" className="footer-logo" />
          <div className="footer-socials">
            <a><i className="fab fa-facebook-f"></i></a>
            <a><i className="fab fa-twitter"></i></a>
            <a><i className="fab fa-linkedin-in"></i></a>
            <a><i className="fab fa-instagram"></i></a>
          </div>
        </div>
        <div className="footer-section">
          <h4>Site information</h4>
          <ul>
            <li><a>Accessibility</a></li>
            <li><a>Terms and conditions</a></li>
            <li><a>Privacy</a></li>
            <li><a>Contact Us</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul>
            <h3>ZEST Digi Media</h3>
            <li>H.No 5-58/5, 2nd Floor, Road No. 03,</li>
            <li>Budha Nagar Colony, Uppal Bus Depot,</li>
            <li>Hyderabad, Telangana-500092.</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Stay Updated</h4>
          <form className="newsletter">
            <input type="email" placeholder="Your email address" required/>
            <button type="submit">Sign Up</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p>2024 © All Rights Reserved. Zest digi media</p>
        <p>Designed by Zest Team</p>
      </div>
    </footer>
    </>
  );
}
