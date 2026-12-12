import type { Metadata } from 'next';
import { CtaBand } from '@/components/layout/CtaBand';
import { HomeHero } from '@/components/sections/HomeHero';
import { IndustryChips } from '@/components/sections/IndustryChips';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { ServiceGrid } from '@/components/sections/ServiceGrid';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Marquee } from '@/components/visuals/Marquee';
import { principles } from '@/content/innovation';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({ path: '/' });

const capabilities = [
  'Agentic AI',
  'LLM Integration',
  'Generative AI',
  'Intelligent Document Processing',
  'OCR & Data Extraction',
  'Workflow Automation',
  'Web & Mobile Apps',
  'Enterprise Software',
  'AWS Cloud',
  'CI/CD',
  'Data Engineering',
  'Business Intelligence',
  'Legacy Modernization'
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <Marquee items={capabilities} />

      {/* Introduction */}
      <section className="section" id="intro" aria-labelledby="intro-title">
        <div className="container split">
          <SectionHeading
            id="intro-title"
            eyebrow="Who we are"
            title={
              <>
                An AI-first technology company, built for what <span className="text-gradient">comes next</span>.
              </>
            }
          />
          <Reveal className="prose" delay={100}>
            <p>
              Navirax AI is a new technology and digital transformation company. We are being built around one belief:
              artificial intelligence, applied with sound engineering, can change how every organization works.
            </p>
            <p>
              We are setting out to help startups, growing businesses and enterprises design intelligent software,
              automate complex processes and modernize their technology, with a focus on practical outcomes over hype.
            </p>
            <ButtonLink href="/about" variant="ghost" arrow>
              Our vision and story
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="section section-alt" aria-labelledby="services-title">
        <div className="container">
          <div className="section-top">
            <SectionHeading
              id="services-title"
              eyebrow="What we intend to offer"
              title="Six focused practices. One intelligent approach."
              lead="Our planned service areas cover the full journey, from AI strategy and agents to software, automation, cloud and data."
            />
            <Reveal delay={120}>
              <ButtonLink href="/services" variant="secondary" arrow>
                All services
              </ButtonLink>
            </Reveal>
          </div>
          <ServiceGrid />
        </div>
      </section>

      {/* Principles */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <SectionHeading
            id="why-title"
            align="center"
            eyebrow="How we work"
            title="Principles that guide every engagement"
            lead="As a new company, we are defining our standards from day one, and holding ourselves to them."
          />
          <ul className="grid grid-3" role="list">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80}>
                <SpotlightCard as="div" className="card-center">
                  <span className="card-icon">
                    <Icon name={p.icon} />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="section section-alt" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            id="process-title"
            eyebrow="Our approach"
            title="From first conversation to scaled solution"
            lead="A clear, collaborative delivery model designed to reduce risk and show progress early."
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* Industries */}
      <section className="section" aria-labelledby="ind-title">
        <div className="container">
          <SectionHeading
            id="ind-title"
            align="center"
            eyebrow="Industries"
            title="Designed for sectors where intelligence matters"
            lead="We are focusing on industries with document-heavy, data-rich and process-driven operations."
          />
          <IndustryChips />
          <Reveal className="center-actions">
            <ButtonLink href="/industries" variant="ghost" arrow>
              Explore industries
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
