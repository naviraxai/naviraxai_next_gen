import { Icon, type IconName } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { integratedExample, services } from '@/content/services';

const pillarIcon: Record<string, IconName> = { AI: 'brain', Software: 'code', Cloud: 'cloud' };
const lifecycle = ['Consulting', 'Development', 'Deployment', 'Support'];

/** Shows the three pillars as one integrated solution, with an animated lifecycle rail. */
export function Integrated({ alt = false }: { alt?: boolean }) {
  return (
    <section className={`section ${alt ? 'section-alt' : ''}`} aria-labelledby="integrated-title">
      <div className="container">
        <SectionHeading
          id="integrated-title"
          align="center"
          eyebrow="One technology partner"
          title={
            <>
              AI, software and cloud, <span className="text-gradient">working as one</span>
            </>
          }
          lead="Our three pillars are designed to combine. Instead of three separate vendors and projects, you get one integrated solution and one accountable team."
        />

        <div className="int-pillars">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 100} className="int-pillar">
              <span className="card-icon">
                <Icon name={s.icon} />
              </span>
              <p className="int-kicker">{['Intelligence', 'Engineering', 'Infrastructure'][i]}</p>
              <h3>{s.name}</h3>
            </Reveal>
          ))}
          <span className="int-link int-link-1" aria-hidden="true" />
          <span className="int-link int-link-2" aria-hidden="true" />
        </div>

        <Reveal className="int-rail" delay={150}>
          <ol>
            {lifecycle.map((l, i) => (
              <li key={l} style={{ '--i': i } as React.CSSProperties}>
                <span className="int-dot" />
                {l}
              </li>
            ))}
          </ol>
          <span className="int-rail-beam" aria-hidden="true" />
        </Reveal>

        <Reveal className="int-example" delay={200}>
          <h3 className="mini-title">{integratedExample.title}</h3>
          <ol>
            {integratedExample.steps.map((s, i) => (
              <li key={s.pillar}>
                <span className="int-step">
                  <Icon name={pillarIcon[s.pillar]} size={18} />
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
