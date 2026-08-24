import { Link } from "react-router-dom";
import { site } from "../content/site";
import { useBackgroundMusic } from "./BackgroundMusic";

type NavProps = {
  page: "home" | "about";
};

function MuteIcon({ playing }: { playing: boolean }) {
  if (playing) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 10v4h3.5L12 18V6L7.5 10H4Z"
          fill="currentColor"
        />
        <path
          d="M15.5 9.5a4 4 0 0 1 0 5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M17.8 7a7 7 0 0 1 0 10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 10v4h3.5L12 18V6L7.5 10H4Z" fill="currentColor" />
      <path
        d="M16 9.5 20.5 14.5M20.5 9.5 16 14.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Nav({ page }: NavProps) {
  const { playing, toggle } = useBackgroundMusic();

  return (
    <div className="nav-wrap">
      <nav className="nav">
        <div className="nav-name">
          <Link to="/" className="nav-link">
            {site.name.replace(" ", "\u00a0")}
          </Link>
        </div>
        <div className="nav-right">
          <button
            type="button"
            className="nav-link nav-music"
            onClick={toggle}
            aria-label={playing ? "Pause background music" : "Play background music"}
            aria-pressed={playing}
            title={playing ? "Pause" : "Play"}
          >
            <MuteIcon playing={playing} />
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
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
