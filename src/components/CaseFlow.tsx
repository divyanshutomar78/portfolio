type FlowStep = {
  label: string;
  note?: string;
};

type CaseFlowProps = {
  label?: string;
  steps: FlowStep[];
};

export function CaseFlow({ label, steps }: CaseFlowProps) {
  return (
    <div className="case-flow">
      {label ? <div className="case-flow-label">{label}</div> : null}
      <ol className="case-flow-track">
        {steps.map((step, index) => (
          <li key={`${step.label}-${index}`} className="case-flow-item">
            {index > 0 ? (
              <span className="case-flow-arrow" aria-hidden="true">
                →
              </span>
            ) : null}
            <div className="case-flow-node">
              <span className="case-flow-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="case-flow-title">{step.label}</span>
              {step.note ? (
                <span className="case-flow-note">{step.note}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

type CaseFlowBranchProps = {
  label?: string;
  before: FlowStep[];
  branches: FlowStep[];
  after: FlowStep[];
};

export function CaseFlowBranch({
  label,
  before,
  branches,
  after,
}: CaseFlowBranchProps) {
  return (
    <div className="case-flow case-flow-branch">
      {label ? <div className="case-flow-label">{label}</div> : null}
      <div className="case-flow-branch-layout">
        <ol className="case-flow-track case-flow-track-compact">
          {before.map((step, index) => (
            <li key={`before-${step.label}`} className="case-flow-item">
              {index > 0 ? (
                <span className="case-flow-arrow" aria-hidden="true">
                  →
                </span>
              ) : null}
              <div className="case-flow-node">
                <span className="case-flow-title">{step.label}</span>
              </div>
            </li>
          ))}
        </ol>

        <span className="case-flow-arrow case-flow-arrow-static" aria-hidden="true">
          →
        </span>

        <ul className="case-flow-branches">
          {branches.map((step) => (
            <li key={step.label} className="case-flow-node case-flow-node-branch">
              <span className="case-flow-title">{step.label}</span>
              {step.note ? (
                <span className="case-flow-note">{step.note}</span>
              ) : null}
            </li>
          ))}
        </ul>

        <span className="case-flow-arrow case-flow-arrow-static" aria-hidden="true">
          →
        </span>

        <ol className="case-flow-track case-flow-track-compact">
          {after.map((step, index) => (
            <li key={`after-${step.label}`} className="case-flow-item">
              {index > 0 ? (
                <span className="case-flow-arrow" aria-hidden="true">
                  →
                </span>
              ) : null}
              <div className="case-flow-node">
                <span className="case-flow-title">{step.label}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

type SitemapItem = {
  label: string;
  children?: string[];
};

type CaseSitemapProps = {
  label?: string;
  items: SitemapItem[];
};

export function CaseSitemap({ label, items }: CaseSitemapProps) {
  return (
    <div className="case-flow case-sitemap">
      {label ? <div className="case-flow-label">{label}</div> : null}
      <ul className="case-sitemap-grid">
        {items.map((item) => (
          <li key={item.label} className="case-sitemap-card">
            <div className="case-flow-node case-flow-node-root">
              <span className="case-flow-title">{item.label}</span>
            </div>
            {item.children?.length ? (
              <ul className="case-sitemap-children">
                {item.children.map((child) => (
                  <li key={child}>
                    <span className="case-sitemap-link" aria-hidden="true">
                      ↳
                    </span>
                    <span>{child}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

type IANode = {
  label: string;
  children?: IANode[];
};

type CaseIATreeProps = {
  label?: string;
  root: IANode;
};

export function CaseIATree({ label, root }: CaseIATreeProps) {
  const branches = root.children ?? [];

  return (
    <div className="case-flow case-ia">
      {label ? <div className="case-flow-label">{label}</div> : null}
      <div className="case-ia-tree" role="tree" aria-label={label ?? root.label}>
        <div className="case-ia-root">
          <div className="case-flow-node case-flow-node-root case-ia-node">
            <span className="case-flow-title">{root.label}</span>
          </div>
        </div>

        {branches.length > 0 ? (
          <>
            <div className="case-ia-spine" aria-hidden="true" />
            <div className="case-ia-rail" aria-hidden="true" />
            <ul className="case-ia-branches">
              {branches.map((branch) => (
                <li key={branch.label} className="case-ia-branch" role="treeitem">
                  <div className="case-ia-stem" aria-hidden="true" />
                  <div className="case-flow-node case-ia-node">
                    <span className="case-flow-title">{branch.label}</span>
                  </div>
                  {branch.children?.length ? (
                    <ul className="case-ia-leaves" role="group">
                      {branch.children.map((leaf) => (
                        <li key={leaf.label}>
                          <div className="case-ia-leaf-stem" aria-hidden="true" />
                          <div className="case-flow-node case-ia-node case-ia-leaf">
                            <span className="case-flow-title">{leaf.label}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </div>
  );
}
