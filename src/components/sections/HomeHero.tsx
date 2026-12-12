import { ButtonLink } from '@/components/ui/Button';
import { HeroVisual } from '@/components/visuals/HeroVisual';
import { GridFloor } from "@/components/visuals/GridFloor";
import { NeuralCanvas } from '@/components/visuals/NeuralCanvas';
import { RotatingWords } from '@/components/visuals/RotatingWords';
import { siteConfig } from '@/config/site';

export function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <NeuralCanvas />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-aurora" aria-hidden="true" />
      <GridFloor />

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="badge anim-in">
            <span className="badge-dot" />
            Now launching · {siteConfig.tagline}
          </p>
          <h1 id="hero-title" className="anim-in" style={{ animationDelay: '80ms' }}>
            Transforming Businesses with <span className="text-gradient">AI</span> and Intelligent Technology.
          </h1>
          <p className="lead anim-in" style={{ animationDelay: '160ms' }}>
            We design intelligent software, build AI-powered solutions, and automate business processes to help
            organizations work smarter, innovate faster, and grow confidently.
          </p>
          <div className="hero-actions anim-in" style={{ animationDelay: '240ms' }}>
            <ButtonLink href="/services" size="lg" arrow>
              Explore Our Solutions
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Let&apos;s Build Together
            </ButtonLink>
          </div>
          <p className="hero-rotator anim-in" style={{ animationDelay: '320ms' }}>
            Engineering{' '}
            <RotatingWords words={['AI agents', 'enterprise software', 'intelligent automation', 'cloud platforms', 'data products']} />
          </p>
        </div>
        <HeroVisual />
      </div>

      <a href="#intro" className="scroll-cue" aria-label="Scroll to introduction">
        <span />
      </a>
    </section>
  );
}
