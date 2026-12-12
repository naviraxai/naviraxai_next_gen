import { services } from '@/content/services';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

export function ServiceGrid() {
  return (
    <ul className="grid grid-3 service-grid" role="list">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={(i % 3) * 80}>
          <SpotlightCard href={`/services#${s.slug}`} as="div">
            <span className="card-index">0{i + 1}</span>
            <span className="card-icon">
              <Icon name={s.icon} />
            </span>
            <h3>{s.name}</h3>
            <p>{s.short}</p>
            <span className="card-more">
              Learn more <Icon name="arrow" size={16} />
            </span>
          </SpotlightCard>
        </Reveal>
      ))}
    </ul>
  );
}
