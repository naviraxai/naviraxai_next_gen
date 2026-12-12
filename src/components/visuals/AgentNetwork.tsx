import { NMark } from './NMark';
import { Icon } from '@/components/ui/Icon';
import { exampleAgents } from '@/content/platform';

/**
 * Animated multi-agent orchestration diagram: agents arranged around a central
 * orchestrator with requests and results pulsing along the connections.
 */
export function AgentNetwork() {
  const n = exampleAgents.length;
  const pos = exampleAgents.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + 38 * Math.cos(a), y: 50 + 36 * Math.sin(a) };
  });

  return (
    <div className="agent-net" aria-hidden="true">
      <svg className="agent-net-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {pos.map((p, i) => (
          <g key={i}>
            <line x1="50" y1="50" x2={p.x} y2={p.y} className="an-line" />
            <line x1="50" y1="50" x2={p.x} y2={p.y} className="an-pulse" pathLength={100} style={{ animationDelay: `${i * 0.55}s` }} />
          </g>
        ))}
        <circle cx="50" cy="50" r="30" className="an-ring" />
      </svg>

      <div className="an-hub">
        <span className="an-hub-glow" />
        <NMark size={56} animated />
        <span className="an-hub-label">Orchestrator</span>
      </div>

      {exampleAgents.map((a, i) => (
        <div
          key={a.name}
          className={`an-agent glass-panel ${i === n - 1 ? 'is-new' : ''}`}
          style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%`, animationDelay: `${i * 0.4}s` }}
        >
          <span className="an-icon">
            <Icon name={i === n - 1 ? 'spark' : a.icon} size={16} />
          </span>
          <span className="an-text">
            <strong>{a.name}</strong>
            <small>{i === n - 1 ? '+ add unlimited' : 'active'}</small>
          </span>
          {i !== n - 1 && <span className="an-status" />}
        </div>
      ))}
    </div>
  );
}
