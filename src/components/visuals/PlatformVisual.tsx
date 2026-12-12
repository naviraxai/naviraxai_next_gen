/**
 * Illustrative product preview for Navirax Flow: an animated process diagram
 * with a token travelling through it, plus a decision-table card and a live
 * operations card. Pure SVG/CSS, decorative only.
 */
export function PlatformVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`pv ${compact ? 'pv-compact' : ''}`} aria-hidden="true">
      <div className="pv-window glass-panel">
        <div className="pv-bar">
          <span className="pv-dots"><i /><i /><i /></span>
          <span className="pv-title">Process Studio · Customer Onboarding</span>
          <span className="pv-pill">Preview</span>
        </div>
        <div className="pv-canvas">
          <svg viewBox="0 0 640 260" className="pv-svg">
            <defs>
              <linearGradient id="pvg" x1="0" x2="1">
                <stop offset="0" stopColor="#22d3ee" />
                <stop offset="1" stopColor="#3b5bfd" />
              </linearGradient>
            </defs>
            {/* flows */}
            <g className="pv-flows">
              <path d="M58 130 H112" />
              <path d="M212 130 H252" />
              <path d="M352 130 H392" />
              <path d="M452 130 C470 130 470 70 492 70" />
              <path d="M452 130 C470 130 470 190 492 190" />
              <path d="M592 70 C612 70 612 130 616 130" />
              <path d="M592 190 C612 190 612 130 616 130" />
            </g>
            <path
              className="pv-token-path"
              d="M58 130 H112 M112 130 H212 M212 130 H252 M252 130 H352 M352 130 H392 M392 130 L422 100 L452 130 C470 130 470 70 492 70 H592 C612 70 612 130 616 130"
              pathLength={100}
            />
            {/* start / end */}
            <circle cx="44" cy="130" r="14" className="pv-event" />
            <circle cx="626" cy="130" r="12" className="pv-event pv-end" />
            {/* tasks */}
            <g className="pv-task" style={{ '--d': '0s' } as React.CSSProperties}>
              <rect x="112" y="104" width="100" height="52" rx="10" />
              <text x="162" y="127">Capture</text>
              <text x="162" y="143" className="pv-sub">Smart form</text>
            </g>
            <g className="pv-task" style={{ '--d': '1.2s' } as React.CSSProperties}>
              <rect x="252" y="104" width="100" height="52" rx="10" />
              <text x="302" y="127">AI Extract</text>
              <text x="302" y="143" className="pv-sub">Documents</text>
            </g>
            <g className="pv-gateway" style={{ '--d': '2.4s' } as React.CSSProperties}>
              <path d="M422 100 L452 130 L422 160 L392 130 Z" />
              <text x="422" y="135">◆</text>
            </g>
            <g className="pv-task" style={{ '--d': '3.4s' } as React.CSSProperties}>
              <rect x="492" y="46" width="100" height="48" rx="10" />
              <text x="542" y="68">Auto-approve</text>
              <text x="542" y="83" className="pv-sub">Rules passed</text>
            </g>
            <g className="pv-task pv-task-alt">
              <rect x="492" y="166" width="100" height="48" rx="10" />
              <text x="542" y="188">Human review</text>
              <text x="542" y="203" className="pv-sub">Exceptions</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="pv-card pv-rules glass-panel">
        <p className="pv-card-title">Decision table</p>
        <table>
          <tbody>
            <tr><td>Score ≥ 80</td><td><span className="pv-ok">Approve</span></td></tr>
            <tr><td>50 – 79</td><td><span className="pv-warn">Review</span></td></tr>
            <tr><td>&lt; 50</td><td><span className="pv-bad">Decline</span></td></tr>
          </tbody>
        </table>
      </div>

      {!compact && (
        <div className="pv-card pv-ops glass-panel">
          <p className="pv-card-title">Operations <span className="pv-live" /></p>
          <div className="pv-bars">
            {[62, 80, 45, 92, 70, 85, 58].map((h, i) => (
              <span key={i} style={{ '--h': `${h}%`, '--i': i } as React.CSSProperties} />
            ))}
          </div>
          <p className="pv-caption">Cases in flight · sample data</p>
        </div>
      )}
    </div>
  );
}
