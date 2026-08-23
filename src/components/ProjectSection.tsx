import { useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../content/site";
import { Arrow } from "./Footer";
import { MediaTile } from "./MediaTile";

type Size = "s" | "m" | "l";

export function ProjectSection({
  project,
  first,
}: {
  project: Project;
  first?: boolean;
}) {
  const [size, setSize] = useState<Size>("s");

  return (
    <section id={project.id} className={`section${first ? " first" : ""}`}>
      <div className={`project size-${size}`}>
        <div className="project-left">
          <div className="project-title-wrap">
            <h2 className="project-title">{project.title}</h2>
          </div>
          <div className="size-switcher">
            {(["s", "m", "l"] as const).map((value) => (
              <button
                key={value}
                type="button"
                className={`size-btn size-${value}`}
                onClick={() => setSize(value)}
                aria-pressed={size === value}
              >
                {value.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="project-meta">
          <div className="project-desc">
            <p>{project.description}</p>
            {project.caseStudies?.length ? (
              <div className="project-case-links">
                {project.caseStudies.map((study) =>
                  study.external ? (
                    <a
                      key={study.href}
                      href={study.href}
                      className="out-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {study.label}
                      <Arrow />
                    </a>
                  ) : (
                    <Link key={study.href} to={study.href} className="out-link">
                      {study.label}
                      <Arrow />
                    </Link>
                  ),
                )}
              </div>
            ) : null}
          </div>
          <p className="project-tags">{project.tags}</p>
          <p className="project-dates">{project.dates}</p>
        </div>
        <div className="project-grid">
          {project.media.map((item, index) => (
            <MediaTile
              key={`${project.id}-${index}`}
              id={`${project.id}-${index}`}
              item={item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
