const FRAMEWORK_LABELS = {
  nca_ecc:  'NCA ECC',
  iso27001: 'ISO 27001'
};

const FRAMEWORK_COL_HEADER = {
  nca_ecc:  'NCA ECC Controls Violated',
  iso27001: 'ISO 27001 Controls Violated'
};

function EccPanel({ eccGaps, isoGaps, findings = [], framework, onFrameworkChange }) {
  const gaps = framework === 'iso27001' ? isoGaps : eccGaps;
  const controlKey = framework === 'iso27001' ? 'isoControls' : 'eccControls';

  const categoriesByControl = new Map();
  findings.forEach((finding) => {
    (finding[controlKey] ?? finding.eccControls ?? []).forEach((controlId) => {
      if (!categoriesByControl.has(controlId)) {
        categoriesByControl.set(controlId, new Set());
      }
      categoriesByControl.get(controlId).add(finding.displayCategory || finding.category.replaceAll('_', ' '));
    });
  });

  return (
    <section className="panel">
      <div className="panel-heading compact">
        <h2>Compliance Gaps</h2>
        <div className="framework-toggle">
          {Object.entries(FRAMEWORK_LABELS).map(([key, label]) => (
            <button
              key={key}
              className={`framework-toggle-btn${framework === key ? ' active' : ''}`}
              onClick={() => onFrameworkChange(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <span>{gaps.length} controls</span>
      </div>
      <div className="ecc-table">
        <div className="ecc-table-head">
          <span>Finding Category</span>
          <span>{FRAMEWORK_COL_HEADER[framework]}</span>
          <span>What The Control Requires</span>
        </div>
        {gaps.map((gap) => (
          <article key={gap.controlId} className="ecc-table-row">
            <div className="ecc-categories">
              {[...(categoriesByControl.get(gap.controlId) || new Set(['General phishing protection']))].map((category) => (
                <span key={`${gap.controlId}-${category}`} className="ecc-category-pill">
                  {category}
                </span>
              ))}
            </div>
            <div>
              <div className="ecc-control-pill">{gap.controlId}</div>
              <div className="muted">{gap.controlName}</div>
            </div>
            <div>
              <div>{gap.whyItMatters}</div>
              <div className="ecc-row-footer">
                <span className="muted">{gap.gap}</span>
                <span className={`priority-chip priority-${gap.priority}`}>{gap.priority}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default EccPanel;
