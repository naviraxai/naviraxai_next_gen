import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { PlatformVisual } from '@/components/visuals/PlatformVisual';
import { Tilt3D } from '@/components/visuals/Tilt3D';
import { platform } from '@/content/platform';

interface Props {
  title?: string;
  text?: string;
  alt?: boolean;
}

/** Reusable promo block linking any page to the Navirax Flow platform. */
export function PlatformCallout({
  title = `Accelerated by ${platform.name}`,
  text = `Many of our solutions are built on ${platform.name}, our own low-code platform for process automation, AI agents and decisioning. It means faster delivery, lower cost and solutions your teams can change themselves.`,
  alt = false
}: Props) {
  return (
    <section className={`section ${alt ? 'section-alt' : ''}`} aria-label={platform.name}>
      <div className="container">
        <Reveal className="platform-callout">
          <div>
            <p className="eyebrow">Our flagship platform</p>
            <h2>{title}</h2>
            <p className="lead">{text}</p>
            <div className="hero-actions">
              <ButtonLink href="/platform" arrow>
                Explore {platform.name}
              </ButtonLink>
              <ButtonLink href={`/contact?service=${platform.slug}`} variant="secondary">
                Request a Demo
              </ButtonLink>
            </div>
          </div>
          <Tilt3D className="tilt-wrap" max={5}>
            <PlatformVisual compact />
          </Tilt3D>
        </Reveal>
      </div>
    </section>
  );
}
