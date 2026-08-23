import { useEffect } from "react";
import { site } from "../content/site";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";

export function About() {
  useEffect(() => {
    document.title = "Contact";
  }, []);

  return (
    <div className="page">
      <Nav page="about" />
      <div className="about-section">
        <div className="about-grid">
          <div className="about">
            <img
              src={site.about.photo}
              alt=""
              className="about-photo"
              width={500}
            />
            {site.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <p>
              <span className="hand-sign">{site.about.sign}</span>
            </p>
            <h2 className="link-list-title">{site.about.awardsTitle}</h2>
            <ul>
              {site.about.awards.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="out-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <h2 className="link-list-title">{site.about.interviewsTitle}</h2>
            <ul>
              {site.about.interviews.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="out-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
