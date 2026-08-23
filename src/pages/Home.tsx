import { useEffect } from "react";
import { site } from "../content/site";
import { Footer } from "../components/Footer";
import { LightboxProvider } from "../components/Lightbox";
import { Nav } from "../components/Nav";
import { ProjectSection } from "../components/ProjectSection";

export function Home() {
  useEffect(() => {
    document.title = site.title;
  }, []);

  return (
    <LightboxProvider>
      <div className="page">
        <Nav page="home" />
        <section className="hero">
          <div className="sticky-note-wrap">
            <p className="sticky-note-text">
              {site.hero.body}
              <br />
              <br />
              {site.hero.bodyMore}
              <br />
              <br />
              {site.hero.sign}
            </p>
            <div className="sticky-note" />
            <div className="sticky-note-shadow" />
            <div className="sticky-note-shadow s2" />
            <div className="sticky-note-shadow s3" />
          </div>
        </section>
        {site.projects.map((project, index) => (
          <ProjectSection
            key={project.id}
            project={project}
            first={index === 0}
          />
        ))}
        <Footer />
      </div>
    </LightboxProvider>
  );
}
