import React from "react";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div>
          <h2>🍛 Habesha Eats</h2>
          <p>Bringing authentic Ethiopian cuisine and your favorite adapted dishes right to your door.</p>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery Areas</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h2>Get In Touch</h2>
          <ul>
            <li>+251 900 000 000</li>
            <li>hello@habeshaeats.com</li>
            <li>Addis Ababa, Ethiopia</li>
          </ul>
        </div>
      </div>
      <p className="footer-copyright">© 2026 Habesha Eats. All rights reserved.</p>
    </div>
  );
};

export default Footer;
