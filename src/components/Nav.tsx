import { Link } from "react-router-dom";
import { site } from "../content/site";

type NavProps = {
  page: "home" | "about";
};

export function Nav({ page }: NavProps) {
  return (
    <div className="nav-wrap">
      <nav className="nav">
        <div className="nav-name">
          <Link to="/" className="nav-link">
            {site.name.replace(" ", "\u00a0")}
          </Link>
        </div>
        <div className="nav-right">
          <a
            href={site.nav.twitter.href}
            className="nav-link"
            target="_blank"
            rel="noreferrer"
          >
            {site.nav.twitter.label}
          </a>
          {page === "home" ? (
            <Link to={site.nav.about.href} className="nav-link">
              {site.nav.about.label}
            </Link>
          ) : (
            <Link to={site.nav.work.href} className="nav-link">
              {site.nav.work.label}
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
