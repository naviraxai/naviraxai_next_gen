import { Icon, type IconName } from '@/components/ui/Icon';

const plugins: { icon: IconName; label: string }[] = [
  { icon: 'layers', label: 'New connector' },
  { icon: 'workflow', label: 'Custom task' },
  { icon: 'brain', label: 'AI skill' },
  { icon: 'chart', label: 'New dashboard' }
];

/** Plug-in tiles slide in and dock onto the platform core, one after another, in a loop. */
export function ExtensionVisual() {
  return (
    <div className="ext-visual" aria-hidden="true">
      <div className="ext-core glass-panel">
        <div className="ext-core-head">
          <span className="pv-dots"><i /><i /><i /></span>
          Navirax Flow core
        </div>
        <div className="ext-core-layers">
          <span>Process engine</span>
          <span>Rules &amp; decisions</span>
          <span>Agents &amp; AI</span>
          <span>Integration hub</span>
        </div>
        <div className="ext-slots">
          {plugins.map((p, i) => (
            <span key={p.label} className="ext-slot">
              <span className="ext-plugin" style={{ animationDelay: `${i * 1.6}s` }}>
                <Icon name={p.icon} size={16} />
                {p.label}
              </span>
            </span>
          ))}
        </div>
      </div>
      <div className="ext-ai glass-panel">
        <span className="dot-live" />
        <code>
          ai.build(<span className="tk-s">&quot;feature you need&quot;</span>)
        </code>
        <span className="caret" />
      </div>
    </div>
  );
}
