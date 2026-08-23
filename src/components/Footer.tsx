import { Link } from "react-router-dom";
import { site } from "../content/site";

export function Arrow() {
  return (
    <span className="out-arrow" aria-hidden="true">
      <svg width="8" height="8" viewBox="0 0 18 18" fill="none">
        <path
          d="M2 0V3H12.9L0.400002 15.4L2.6 17.6L15 5.1V16H18V0H2Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

export function Footer() {
  return (
    <div className="footer-section">
      <footer className="footer">
        <div className="footer-left">
          <Link to="/about-contact" className="out-link">
            About/Contact
          </Link>
        </div>
        <div className="footer-right">
          {site.social.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="out-link"
              target="_blank"
              rel="noreferrer"
            >
              {item.label}
              <Arrow />
            </a>
          ))}
        </div>
        <div className="footer-email">{site.emailDisplay}</div>
      </footer>
    </div>
  );
}
