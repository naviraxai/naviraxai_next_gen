import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { techStack } from '@/content/services';

export function TechStack({ alt = false }: { alt?: boolean }) {
  return (
    <section className={`section ${alt ? 'section-alt' : ''}`} aria-labelledby="stack-title">
      <div className="container">
        <SectionHeading
          id="stack-title"
          eyebrow="Technology"
          title="Proven, modern technology"
          lead="We choose mainstream, well-supported technologies so your solution is easy to hire for, maintain and extend."
        />
        <div className="stack-grid">
          {techStack.map((g, i) => (
            <Reveal key={g.group} delay={(i % 3) * 80} className="stack-group">
              <h3 className="mini-title">{g.group}</h3>
              <ul className="tag-list">
                {g.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
