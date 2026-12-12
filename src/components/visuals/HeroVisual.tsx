import { NMark } from "./NMark";
import { Globe3D } from "./Globe3D";
import { Tilt3D } from "./Tilt3D";
import { Icon, type IconName } from '@/components/ui/Icon';

const orbit: { icon: IconName; label: string }[] = [
  { icon: 'brain', label: 'AI Agents' },
  { icon: 'code', label: 'Software' },
  { icon: 'workflow', label: 'Automation' },
  { icon: 'cloud', label: 'Cloud' },
  { icon: 'chart', label: 'Data' },
  { icon: 'layers', label: 'Transform' }
];

const steps = ['Ingest document', 'Extract fields', 'Validate with AI', 'Route for approval'];

/** Decorative hero composition: orbiting capability nodes around an animated N core,
 *  plus an illustrative agent-workflow panel. Pure SVG/CSS – no runtime JS. */
export function HeroVisual() {
  return (
    <Tilt3D className="hero-visual" ariaHidden>
      <Globe3D />
      <div className="orbit-system">
        <svg className="orbit-rings" viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="190" className="ring ring-1" />
          <circle cx="200" cy="200" r="140" className="ring ring-2" />
          <circle cx="200" cy="200" r="90" className="ring ring-3" />
          <circle cx="200" cy="200" r="190" className="ring-scan" pathLength={100} />
        </svg>
        <div className="orbit-core">
          <span className="core-glow" />
          <NMark size={92} animated />
        </div>
        <ul className="orbit-nodes">
          {orbit.map((o, i) => {
            const a = (i / orbit.length) * Math.PI * 2;
            const left = `${(50 + 35 * Math.sin(a)).toFixed(2)}%`;
            const top = `${(50 - 35 * Math.cos(a)).toFixed(2)}%`;
            return (
              <li key={o.label} style={{ left, top }}>
                <span className="orbit-node">
                  <Icon name={o.icon} size={18} />
                  <span>{o.label}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="glass-panel agent-panel">
        <div className="panel-head">
          <span className="dot-live" />
          <span>Agent workflow</span>
          <span className="panel-tag">Illustrative</span>
        </div>
        <ol className="agent-steps">
          {steps.map((s, i) => (
            <li key={s} style={{ '--i': i } as React.CSSProperties}>
              <span className="step-dot" />
              {s}
            </li>
          ))}
        </ol>
      </div>

      <div className="glass-panel code-panel">
        <code>
          <span className="tk-k">await</span> agent.<span className="tk-f">run</span>(
          <span className="tk-s">&quot;automate&quot;</span>)
          <span className="caret" />
        </code>
      </div>
    </Tilt3D>
  );
}
