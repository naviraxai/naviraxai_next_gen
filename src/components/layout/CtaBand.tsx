import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { NMark } from '@/components/visuals/NMark';

interface Props {
  title?: string;
  text?: string;
}

export function CtaBand({
  title = 'Have a problem worth solving with intelligent technology?',
  text = 'Tell us about your project or partnership idea. Every business inquiry is read and answered by our team.'
}: Props) {
  return (
    <section className="section cta-section" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta-band">
          <div className="cta-grid-bg" aria-hidden="true" />
          <NMark size={160} animated className="cta-mark" />
          <div className="cta-copy">
            <h2 id="cta-title">{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <ButtonLink href="/contact" arrow size="lg">
              Let&apos;s Build Together
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="lg">
              View Services
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
