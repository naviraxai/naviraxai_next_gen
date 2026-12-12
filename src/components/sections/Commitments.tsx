import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { commitments, commitmentsNote } from '@/content/commitments';

interface Props {
  alt?: boolean;
  id?: string;
}

/** "Our commitments to you" – ownership, data, transparency, long-term support. */
export function Commitments({ alt = false, id = 'commitments-title' }: Props) {
  return (
    <section className={`section ${alt ? 'section-alt' : ''}`} aria-labelledby={id}>
      <div className="container">
        <SectionHeading
          id={id}
          align="center"
          eyebrow="Our commitments to you"
          title={
            <>
              Your project. Your code. <span className="text-gradient">Your success.</span>
            </>
          }
          lead="We believe in your idea as much as you do, and we work as an extension of your team. These promises apply to every engagement."
        />
        <ul className="grid grid-4" role="list">
          {commitments.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 80}>
              <SpotlightCard as="div">
                <span className="card-icon">
                  <Icon name={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
        <Reveal className="commit-note">
          <Icon name="shield" size={18} />
          <p>{commitmentsNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
