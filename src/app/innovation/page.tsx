import type { Metadata } from 'next';
import { CtaBand } from '@/components/layout/CtaBand';
import { PageHero } from '@/components/layout/PageHero';
import { PlatformCallout } from '@/components/sections/PlatformCallout';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { innovationAreas, principles } from '@/content/innovation';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Innovation',
  description:
    'How Navirax AI approaches innovation in applied AI, intelligent automation, SaaS products and emerging technology.',
  path: '/innovation'
});

const roadmap = [
  { phase: 'Now', title: 'Navirax Flow early access', text: 'Opening the platform to launch partners, alongside our services practice.' },
  { phase: 'Next', title: 'Agent Studio & templates', text: 'Ready-made AI agents and process templates for common business needs.' },
  { phase: 'Later', title: 'Marketplace & AI tools', text: 'A library of agents, connectors and focused AI tools built from repeatable needs.' }
];

export default function InnovationPage() {
  return (
    <>
      <PageHero
        eyebrow="Innovation"
        title={
          <>
            Where research meets <span className="text-gradient">real-world engineering</span>.
          </>
        }
        lead="Innovation at Navirax AI means turning fast-moving advances in AI and automation into dependable solutions and, over time, our own products."
      />

      <section className="section" aria-labelledby="areas-title">
        <div className="container">
          <SectionHeading
            id="areas-title"
            eyebrow="Focus areas"
            title="What we are exploring and building"
            lead="Our innovation work centres on four areas that we believe will shape how businesses operate over the coming decade."
          />
          <ul className="grid grid-2" role="list">
            {innovationAreas.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 2) * 80}>
                <SpotlightCard as="div" className="card-lg">
                  <span className="card-icon">
                    <Icon name={a.icon} />
                  </span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <ul className="tag-list">
                    {a.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="roadmap-title">
        <div className="container">
          <SectionHeading
            id="roadmap-title"
            align="center"
            eyebrow="Direction"
            title="Our innovation roadmap"
            lead="An indicative view of where we are heading. Timing will depend on client needs and partnerships."
          />
          <ol className="roadmap">
            {roadmap.map((r, i) => (
              <Reveal as="li" key={r.phase} delay={i * 120} className="roadmap-item">
                <span className="roadmap-phase">{r.phase}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="resp-title">
        <div className="container">
          <SectionHeading id="resp-title" align="center" eyebrow="Responsible AI" title="Innovation with guardrails" />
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

      <PlatformCallout alt title="Innovation you can use today" />

      <CtaBand title="Have an idea for an AI product or tool?" text="We are interested in early partnerships and co-development opportunities." />
    </>
  );
}
