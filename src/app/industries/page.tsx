import type { Metadata } from 'next';
import { CtaBand } from '@/components/layout/CtaBand';
import { PageHero } from '@/components/layout/PageHero';
import { PlatformCallout } from '@/components/sections/PlatformCallout';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { industries } from '@/content/industries';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Industries',
  description:
    'Navirax AI is focusing on insurance, banking and finance, healthcare, retail, education, logistics and startups, applying AI and automation to industry-specific challenges.',
  path: '/industries'
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Applying intelligence where it <span className="text-gradient">creates the most value</span>.
          </>
        }
        lead="We are focusing on sectors with complex documents, large volumes of data and process-heavy operations, where AI and automation can make a clear difference."
      />

      <section className="section" aria-label="Industry focus areas">
        <div className="container">
          <ul className="grid grid-3 industry-grid" role="list">
            {industries.map((ind, i) => (
              <Reveal as="li" key={ind.slug} id={ind.slug} delay={(i % 3) * 80}>
                <SpotlightCard as="div">
                  <span className="card-icon">
                    <Icon name={ind.icon} />
                  </span>
                  <h2 className="h3">{ind.name}</h2>
                  <p>{ind.summary}</p>
                  <h3 className="mini-title">Opportunities we see</h3>
                  <ul className="mini-list">
                    {ind.opportunities.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </ul>
          <Reveal className="note-box">
            <Icon name="spark" size={20} />
            <p>
              Don&apos;t see your industry? The same AI, automation and engineering capabilities apply across many
              sectors. Tell us about your challenge and we will tell you honestly whether we can help.
            </p>
          </Reveal>
        </div>
      </section>

      <PlatformCallout
        alt
        title="One platform, configured for your industry"
        text="Navirax Flow is industry-neutral. Processes, rules, documents and agents are configured for your sector, so you get a tailored solution on a proven foundation."
      />

      <CtaBand title="Exploring AI for your industry?" />
    </>
  );
}
