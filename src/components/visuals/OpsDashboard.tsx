const rows = [
  { id: 'C-1042', step: 'AI extraction', state: 'run' },
  { id: 'C-1041', step: 'Rules check', state: 'ok' },
  { id: 'C-1040', step: 'Human review', state: 'wait' },
  { id: 'C-1039', step: 'Integration', state: 'ok' },
  { id: 'C-1038', step: 'Auto-approved', state: 'ok' }
];
const label: Record<string, string> = { run: 'Running', ok: 'Done', wait: 'In queue' };

/** Illustrative operations console with sample data: KPIs, SLA ring, live case feed. */
export function OpsDashboard() {
  return (
    <div className="ops-dash glass-panel" aria-hidden="true">
      <div className="pv-bar">
        <span className="pv-dots"><i /><i /><i /></span>
        <span className="pv-title">Operations Console</span>
        <span className="pv-pill">Sample data</span>
      </div>
      <div className="ops-body">
        <div className="ops-kpis">
          <div><small>In flight</small><strong>128</strong></div>
          <div><small>Automated</small><strong>74%</strong></div>
          <div><small>Avg. cycle</small><strong>3.2h</strong></div>
        </div>
        <div className="ops-main">
          <div className="ops-ring">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="48" className="ops-ring-bg" />
              <circle cx="60" cy="60" r="48" className="ops-ring-fg" pathLength={100} />
            </svg>
            <span><strong>96%</strong><small>within SLA</small></span>
          </div>
          <ul className="ops-feed">
            {rows.map((r, i) => (
              <li key={r.id} style={{ animationDelay: `${i * 0.25}s` }}>
                <span className="ops-id">{r.id}</span>
                <span className="ops-step">{r.step}</span>
                <span className={`ops-state is-${r.state}`}>{label[r.state]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
