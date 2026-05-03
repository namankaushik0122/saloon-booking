import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">✦ The Monarch Saloon</span>
            <p className="footer-tagline">
              Where every cut tells a story.<br />Where tradition meets mastery.
            </p>
          </div>

          <div className="footer-info">
            <h4 className="footer-heading">Hours</h4>
            <div className="footer-hours">
              <span>Mon – Sat</span><span>9:00 AM – 7:00 PM</span>
              <span>Sunday</span><span>Closed</span>
            </div>
          </div>

          <div className="footer-info">
            <h4 className="footer-heading">Contact</h4>
            <p className="footer-contact">📍 Civil Lines, Saharanpur</p>
            <p className="footer-contact">📞 +91 98765 43210</p>
            <p className="footer-contact">✉ hello@monarchsaloon.in</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} The Monarch Saloon. All rights reserved.
          </span>
          <span className="footer-made">
            Built with ♛ in Saharanpur
          </span>
        </div>
      </div>
    </footer>
  );
}
