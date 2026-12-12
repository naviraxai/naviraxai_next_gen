import { processSteps } from '@/content/innovation';
import { Reveal } from '@/components/ui/Reveal';

export function ProcessTimeline() {
  return (
    <ol className="process">
      {processSteps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 100} className="process-step">
          <span className="process-num">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
