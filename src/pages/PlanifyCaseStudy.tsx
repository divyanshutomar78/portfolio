import { useEffect, type ReactNode } from "react";
import { Footer, Arrow } from "../components/Footer";
import { LightboxProvider } from "../components/Lightbox";
import { MediaTile } from "../components/MediaTile";
import { Nav } from "../components/Nav";
import {
  planifyCaseStudy as cs,
  planifyImg,
  planifyMediaIds,
  planifyVid,
} from "../content/planify";
import type { MediaItem } from "../content/site";

function Section({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  const numbered = heading.match(/^(\d+\.\d+)\s+([\s\S]+)$/);

  return (
    <section className="case-section">
      <h2 className="case-heading">
        {numbered ? (
          <>
            <span className="case-heading-num">{numbered[1]}</span>
            <span className="case-heading-text">{numbered[2]}</span>
          </>
        ) : (
          heading
        )}
      </h2>
      <div className="case-body">{children}</div>
    </section>
  );
}

function Tile({
  id,
  item,
}: {
  id: string;
  item: MediaItem;
}) {
  return <MediaTile id={id} item={item} />;
}

export function PlanifyCaseStudy() {
  useEffect(() => {
    document.title = cs.documentTitle;
    window.scrollTo(0, 0);
  }, []);

  return (
    <LightboxProvider ids={planifyMediaIds}>
      <div className="page">
        <Nav page="about" />
        <article className="case-page">
          <header className="case-hero">
            <h1 className="case-title">{cs.title}</h1>
            <p className="case-dek">{cs.dek}</p>
            <div className="case-meta">
              {cs.meta.map((item) => (
                <div key={item.label} className="case-meta-item">
                  <h2 className="case-meta-label">{item.label}</h2>
                  <p className="case-meta-value">{item.value}</p>
                </div>
              ))}
              <div className="case-meta-item">
                <h2 className="case-meta-label">Prototype</h2>
                <a
                  href={cs.prototype.href}
                  className="out-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {cs.prototype.label}
                  <Arrow />
                </a>
              </div>
            </div>
          </header>

          <Section heading="The problem">
            <p>{cs.problem}</p>
          </Section>

          <Section heading={cs.sections.objectives.heading}>
            <p>{cs.sections.objectives.body}</p>
            <div className="case-cards">
              {cs.sections.objectives.metrics.map((item, index) => (
                <div key={item.title} className="case-card">
                  <span className="case-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section heading={cs.sections.originalFlow.heading}>
            <p>{cs.sections.originalFlow.body}</p>
            <div className="case-media">
              <Tile
                id="planify-cs-original"
                item={{ type: "image", src: planifyImg.originalLogin }}
              />
              <Tile
                id="planify-cs-original-vid"
                item={{ type: "video", src: planifyVid.original, full: true }}
              />
            </div>
          </Section>

          <Section heading={cs.sections.research.heading}>
            <p>{cs.sections.research.body}</p>
            <div className="case-quotes">
              {cs.sections.research.quotes.map((item) => (
                <blockquote key={item.name + item.quote.slice(0, 24)}>
                  <p>“{item.quote}”</p>
                  <footer>{item.name}</footer>
                </blockquote>
              ))}
            </div>
          </Section>

          <Section heading={cs.sections.personas.heading}>
            <p>{cs.sections.personas.body}</p>
            <div className="case-personas">
              {cs.sections.personas.items.map((item) => (
                <div key={item.name} className="case-persona">
                  <h3>{item.name}</h3>
                  <p className="case-persona-role">{item.role}</p>
                  <p>{item.blurb}</p>
                  <p>
                    <strong>Goals.</strong> {item.goals}
                  </p>
                  <p>
                    <strong>Needs.</strong> {item.needs}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section heading={cs.sections.baseline.heading}>
            <p>{cs.sections.baseline.body}</p>
            <div className="case-stats">
              {cs.sections.baseline.stats.map((item) => (
                <div key={item.label} className="case-stat">
                  <div className="case-stat-value">{item.value}</div>
                  <div className="case-stat-label">{item.label}</div>
                </div>
              ))}
            </div>
            <div className="case-media cols-1">
              <Tile
                id="planify-cs-metrics-vid"
                item={{
                  type: "video",
                  src: planifyVid.research,
                  poster: planifyImg.metricsPoster,
                  full: true,
                }}
              />
            </div>
          </Section>

          <Section heading={cs.sections.competitors.heading}>
            <p>{cs.sections.competitors.body}</p>
            <div className="case-media cols-3">
              {cs.sections.competitors.items.map((item) => (
                <figure key={item.name} className="case-figure">
                  <Tile
                    id={`planify-cs-${item.name.toLowerCase()}`}
                    item={{ type: "image", src: item.src }}
                  />
                  <figcaption>
                    <strong>{item.name}.</strong> {item.note}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="case-follow">{cs.sections.competitors.analysis}</p>
          </Section>

          <Section heading={cs.sections.findings.heading}>
            <p>{cs.sections.findings.body}</p>
            <div className="case-steps">
              {cs.sections.findings.items.map((item, index) => (
                <div key={item.title} className="case-step">
                  <span className="case-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section heading={cs.sections.strategies.heading}>
            <p>{cs.sections.strategies.body}</p>
            <div className="case-steps">
              {cs.sections.strategies.items.map((item, index) => (
                <div key={item.title} className="case-step">
                  <span className="case-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section heading={cs.sections.flows.heading}>
            <p>{cs.sections.flows.body}</p>
            <div className="case-media cols-1">
              <Tile
                id="planify-cs-flow"
                item={{ type: "image", src: planifyImg.signupFlow }}
              />
            </div>
          </Section>

          <Section heading={cs.sections.wireframes.heading}>
            <p>{cs.sections.wireframes.body}</p>
            <div className="case-media">
              <Tile
                id="planify-cs-wire-a"
                item={{ type: "image", src: planifyImg.wireframeA }}
              />
              <Tile
                id="planify-cs-wire-b"
                item={{ type: "image", src: planifyImg.wireframeB }}
              />
              <Tile
                id="planify-cs-wire-c"
                item={{ type: "image", src: planifyImg.wireframeC }}
              />
              <Tile
                id="planify-cs-wire-d"
                item={{ type: "image", src: planifyImg.wireframeD }}
              />
            </div>
            <div className="case-media cols-1">
              <Tile
                id="planify-cs-wire-e"
                item={{ type: "image", src: planifyImg.wireframeE }}
              />
            </div>
          </Section>

          <Section heading={cs.sections.system.heading}>
            <p>{cs.sections.system.body}</p>
            <div className="case-media cols-1">
              <Tile
                id="planify-cs-grid"
                item={{ type: "image", src: planifyImg.grid }}
              />
            </div>
            <p className="case-follow">{cs.sections.system.gridNote}</p>
          </Section>

          <Section heading={cs.sections.components.heading}>
            <p>{cs.sections.components.body}</p>
          </Section>

          <Section heading={cs.sections.finals.heading}>
            <p>{cs.sections.finals.body}</p>
            <a
              href={cs.prototype.href}
              className="out-link"
              target="_blank"
              rel="noreferrer"
            >
              {cs.prototype.label}
              <Arrow />
            </a>
            <div className="case-media cols-3">
              <Tile
                id="planify-cs-final-login"
                item={{ type: "image", src: planifyImg.finalLogin }}
              />
              <Tile
                id="planify-cs-final-phone"
                item={{ type: "image", src: planifyImg.finalPhone }}
              />
              <Tile
                id="planify-cs-final-pin"
                item={{ type: "image", src: planifyImg.finalPin }}
              />
            </div>
            <div className="case-media">
              <Tile
                id="planify-cs-proto-vid"
                item={{ type: "video", src: planifyVid.prototype, full: true }}
              />
              <Tile
                id="planify-cs-final-vid"
                item={{ type: "video", src: planifyVid.final, full: true }}
              />
            </div>
          </Section>

          <Section heading={cs.sections.impact.heading}>
            <p>{cs.sections.impact.body}</p>
            <div className="case-stats five">
              {cs.sections.impact.stats.map((item) => (
                <div key={item.label} className="case-stat">
                  <div className="case-stat-value">{item.value}</div>
                  <div className="case-stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </Section>

          <p className="case-thanks">
            Thank you for reading. Contact me at{" "}
            <a href="mailto:divyanshutomar78@gmail.com">
              divyanshutomar78@gmail.com
            </a>
          </p>
        </article>
        <Footer />
      </div>
    </LightboxProvider>
  );
}
