import { useEffect, type ReactNode } from "react";
import {
  CaseFlow,
  CaseFlowBranch,
  CaseIATree,
  CaseSitemap,
} from "../components/CaseFlow";
import { Footer, Arrow } from "../components/Footer";
import { LightboxProvider } from "../components/Lightbox";
import { MediaTile } from "../components/MediaTile";
import { Nav } from "../components/Nav";
import {
  bidImg,
  planifyBidCaseStudy as cs,
  planifyBidMediaIds,
} from "../content/planifyBid";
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

function Tile({ id, item }: { id: string; item: MediaItem }) {
  return <MediaTile id={id} item={item} />;
}

export function PlanifyBidCaseStudy() {
  useEffect(() => {
    document.title = cs.documentTitle;
    window.scrollTo(0, 0);
  }, []);

  return (
    <LightboxProvider ids={[...planifyBidMediaIds]}>
      <div className="page">
        <Nav page="about" />
        <article className="case-page">
          <header className="case-hero">
            <h1 className="case-title">{cs.title}</h1>
            <p className="case-dek wrap">{cs.dek}</p>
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

          <Section heading="Project overview">
            <p>{cs.overview}</p>
            <div className="case-media">
              <Tile
                id="bid-cs-overview-sell"
                item={{ type: "image", src: bidImg.sellRequests }}
              />
              <Tile
                id="bid-cs-overview-buy"
                item={{ type: "image", src: bidImg.buyRequests }}
              />
            </div>
          </Section>

          <Section heading={cs.role.heading}>
            {cs.role.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            <CaseFlow
              label={cs.role.processFlow.label}
              steps={cs.role.processFlow.steps}
            />
          </Section>

          <Section heading={cs.problem.heading}>
            <p>{cs.problem.body}</p>
            <div className="case-cards">
              {cs.problem.challenges.map((item, index) => (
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

          <Section heading={cs.persona.heading}>
            <p>{cs.persona.intro}</p>
            <div className="case-personas">
              <div className="case-persona">
                <h3>{cs.persona.name}</h3>
                <p className="case-persona-role">{cs.persona.role}</p>
                <p>
                  Age {cs.persona.age} · {cs.persona.location}
                </p>
                <p>{cs.persona.blurb}</p>
                <p>
                  <strong>Needs.</strong> {cs.persona.needs}
                </p>
              </div>
            </div>
            <CaseFlow
              label={cs.persona.dayFlow.label}
              steps={cs.persona.dayFlow.steps}
            />
            <div className="case-media">
              <div className="case-card">
                <h3>Challenges</h3>
                {cs.persona.challenges.map((item) => (
                  <p key={item.title}>
                    <strong>{item.title}.</strong> {item.body}
                  </p>
                ))}
              </div>
              <div className="case-card">
                <h3>Goals</h3>
                <p>
                  Maximize profitability while keeping shares available for
                  investors. The system should:
                </p>
                <ol className="case-list">
                  {cs.persona.goals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ol>
              </div>
            </div>
          </Section>

          <Section heading={cs.research.heading}>
            <p>{cs.research.body}</p>
            <CaseFlow
              label={cs.research.loopFlow.label}
              steps={cs.research.loopFlow.steps}
            />
          </Section>

          <Section heading={cs.hmw.heading}>
            <div className="case-cards">
              {cs.hmw.items.map((item, index) => (
                <div key={item.slice(0, 48)} className="case-card">
                  <span className="case-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section heading={cs.highLevel.heading}>
            <p>{cs.highLevel.body}</p>
            <CaseSitemap
              label={cs.highLevel.moduleMap.label}
              items={cs.highLevel.moduleMap.items}
            />
            <div className="case-cards">
              {cs.highLevel.pillars.map((item, index) => (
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

          <Section heading={cs.flows.heading}>
            <p>{cs.flows.intro}</p>
            <h3 className="case-outcome-title">{cs.flows.buying.title}</h3>
            <CaseFlow
              label={cs.flows.buying.visual.label}
              steps={cs.flows.buying.visual.steps}
            />
            <CaseFlowBranch
              label={cs.flows.buying.sourceBranch.label}
              before={cs.flows.buying.sourceBranch.before}
              branches={cs.flows.buying.sourceBranch.branches}
              after={cs.flows.buying.sourceBranch.after}
            />
            <div className="case-steps">
              {cs.flows.buying.steps.map((item, index) => (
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
            <div className="case-cards">
              {cs.flows.buying.methods.map((item) => (
                <div key={item.title} className="case-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <h3 className="case-outcome-title">{cs.flows.selling.title}</h3>
            <CaseFlow
              label={cs.flows.selling.visual.label}
              steps={cs.flows.selling.visual.steps}
            />
            <div className="case-steps">
              {cs.flows.selling.steps.map((item, index) => (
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
            <div className="case-media">
              <Tile
                id="bid-cs-flow-fulfill-buy"
                item={{ type: "image", src: bidImg.fulfillmentBuy }}
              />
              <Tile
                id="bid-cs-flow-fulfill-sell"
                item={{ type: "image", src: bidImg.fulfillmentSell }}
              />
            </div>
          </Section>

          <Section heading={cs.deepDive.heading}>
            <p>{cs.deepDive.body}</p>
            <div className="case-cards">
              {cs.deepDive.tabs.map((item) => (
                <div key={item.title} className="case-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>

            <h3 className="case-outcome-title">
              {cs.deepDive.tableColumns.heading}
            </h3>
            <p>{cs.deepDive.tableColumns.body}</p>
            <div className="case-cards">
              {cs.deepDive.tableColumns.items.map((item) => (
                <div key={item.title} className="case-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>

            <h3 className="case-outcome-title">
              {cs.deepDive.fulfillment.heading}
            </h3>
            <p>{cs.deepDive.fulfillment.body}</p>
            <CaseFlow
              label={cs.deepDive.fulfillment.visual.label}
              steps={cs.deepDive.fulfillment.visual.steps}
            />
            <div className="case-cards">
              {cs.deepDive.fulfillment.items.map((item) => (
                <div key={item.title} className="case-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>

            <h3 className="case-outcome-title">{cs.deepDive.summary.heading}</h3>
            <p>{cs.deepDive.summary.body}</p>
            <CaseFlow
              label={cs.deepDive.summary.visual.label}
              steps={cs.deepDive.summary.visual.steps}
            />
            <div className="case-steps">
              {cs.deepDive.summary.items.map((item, index) => (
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

            <h3 className="case-outcome-title">{cs.deepDive.filters.heading}</h3>
            <p>{cs.deepDive.filters.body}</p>
            <CaseFlow
              label={cs.deepDive.filters.visual.label}
              steps={cs.deepDive.filters.visual.steps}
            />
            <div className="case-cards">
              {cs.deepDive.filters.items.map((item) => (
                <div key={item.title} className="case-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section heading={cs.ia.heading}>
            <p>{cs.ia.body}</p>
            <CaseIATree
              label={cs.ia.diagram.label}
              root={cs.ia.diagram.root}
            />
            <div className="case-cards">
              {cs.ia.features.map((item, index) => (
                <div key={item.title} className="case-card">
                  <span className="case-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="case-follow">{cs.ia.workflow}</p>
            <CaseFlow
              label={cs.ia.rowFlow.label}
              steps={cs.ia.rowFlow.steps}
            />
            <h3 className="case-outcome-title">
              Supporting user feedback with iterative improvements
            </h3>
            <div className="case-media">
              {cs.ia.feedback.map((item) => (
                <div key={item.slice(0, 40)} className="case-card">
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section heading={cs.tables.heading}>
            <p>{cs.tables.body}</p>
            <div className="case-cards">
              {cs.tables.items.map((item) => (
                <div key={item.title} className="case-card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section heading={cs.ui.heading}>
            <p>{cs.ui.body}</p>
            <a
              href={cs.prototype.href}
              className="out-link"
              target="_blank"
              rel="noreferrer"
            >
              {cs.prototype.label}
              <Arrow />
            </a>
            <div className="case-media">
              {cs.ui.tabs.slice(0, 2).map((shot) => (
                <figure key={shot.id} className="case-figure">
                  <Tile
                    id={`bid-cs-${shot.id}`}
                    item={{ type: "image", src: shot.src }}
                  />
                  <figcaption>
                    <strong>{shot.label}.</strong> {shot.note}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="case-media">
              {cs.ui.tabs.slice(2, 4).map((shot) => (
                <figure key={shot.id} className="case-figure">
                  <Tile
                    id={`bid-cs-${shot.id}`}
                    item={{ type: "image", src: shot.src }}
                  />
                  <figcaption>
                    <strong>{shot.label}.</strong> {shot.note}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="case-media">
              {cs.ui.tabs.slice(4, 6).map((shot) => (
                <figure key={shot.id} className="case-figure">
                  <Tile
                    id={`bid-cs-${shot.id}`}
                    item={{ type: "image", src: shot.src }}
                  />
                  <figcaption>
                    <strong>{shot.label}.</strong> {shot.note}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="case-media">
              {cs.ui.tabs.slice(6, 8).map((shot) => (
                <figure key={shot.id} className="case-figure">
                  <Tile
                    id={`bid-cs-${shot.id}`}
                    item={{ type: "image", src: shot.src }}
                  />
                  <figcaption>
                    <strong>{shot.label}.</strong> {shot.note}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="case-media">
              {cs.ui.tabs.slice(8).map((shot) => (
                <figure key={shot.id} className="case-figure">
                  <Tile
                    id={`bid-cs-${shot.id}`}
                    item={{ type: "image", src: shot.src }}
                  />
                  <figcaption>
                    <strong>{shot.label}.</strong> {shot.note}
                  </figcaption>
                </figure>
              ))}
            </div>
            <h3 className="case-outcome-title">{cs.ui.hierarchy.heading}</h3>
            <p>{cs.ui.hierarchy.body}</p>
            <div className="case-cards">
              {cs.ui.hierarchy.items.map((item, index) => (
                <div key={item.title} className="case-card">
                  <span className="case-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <p className="case-follow">
              <a
                href={cs.medium.href}
                className="out-link"
                target="_blank"
                rel="noreferrer"
              >
                {cs.medium.label}
                <Arrow />
              </a>
            </p>
          </Section>

          <Section heading={cs.outcomes.heading}>
            <p>{cs.outcomes.body}</p>
            <CaseFlow
              label={cs.outcomes.timeFlow.label}
              steps={cs.outcomes.timeFlow.steps}
            />
            <CaseFlow
              label={cs.outcomes.capacityFlow.label}
              steps={cs.outcomes.capacityFlow.steps}
            />
            {cs.outcomes.items.map((item) => (
              <div key={item.title} className="case-outcome">
                <h3 className="case-outcome-title">{item.title}</h3>
                <p>{item.body}</p>
                {item.calc ? (
                  <div className="case-calc">
                    <div className="case-calc-label">{item.calc.label}</div>
                    {item.calc.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                    <p className="case-calc-result">{item.calc.result}</p>
                  </div>
                ) : null}
              </div>
            ))}
            <div className="case-stats">
              {cs.stats.map((item) => (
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
