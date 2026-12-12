import type { Metadata } from 'next';
import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import { siteConfig } from '@/config/site';
import { CtaBand } from '@/components/layout/CtaBand';
import { PageHero } from '@/components/layout/PageHero';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { NMark } from '@/components/visuals/NMark';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'About Us',
  description:
    'Learn about Navirax AI: our vision, mission and philosophy as an emerging AI-first technology and digital transformation company.',
  path: '/about'
});

const pillars: { icon: IconName; label: string; title: string; text: string }[] = [
  {
    icon: 'eye',
    label: 'Vision',
    title: 'Intelligence in every organization',
    text: 'A future where businesses of every size can use artificial intelligence and modern software to work smarter, serve customers better and grow with confidence.'
  },
  {
    icon: 'target',
    label: 'Mission',
    title: 'Engineering practical, intelligent solutions',
    text: 'To design and build AI-powered software, automation and digital platforms that solve real business problems, delivered with engineering discipline and transparency.'
  },
  {
    icon: 'spark',
    label: 'Philosophy',
    title: 'Useful over impressive',
    text: 'Technology should earn its place. We favour clear outcomes, honest advice and maintainable systems over complexity for its own sake.'
  }
];

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: 'users', title: 'Partnership', text: 'We work alongside client teams, sharing knowledge rather than creating dependency.' },
  { icon: 'lock', title: 'Trust & responsibility', text: 'Security, privacy and the responsible use of AI are design requirements, not afterthoughts.' },
  { icon: 'check', title: 'Engineering quality', text: 'Clean architecture, testing and documentation, so solutions stay reliable as they grow.' },
  { icon: 'rocket', title: 'Continuous learning', text: 'AI moves quickly. We invest in research and experimentation to keep our advice current.' }
];

export default function AboutPage() {
  const { founder } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="About Navirax AI"
        title={
          <>
            Innovating intelligence. <span className="text-gradient">Engineering the future.</span>
          </>
        }
        lead="Navirax AI is an emerging AI-first technology company created to help organizations transform through artificial intelligence, intelligent automation and modern software engineering."
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container split split-visual">
          <div>
            <SectionHeading id="story-title" eyebrow="Our story" title="Why Navirax AI exists" />
            <Reveal className="prose" delay={100}>
              <p>
                Artificial intelligence has moved from research labs into everyday business. Yet for many organizations,
                the path from interest to real, working solutions is still unclear: which use cases matter, how to
                connect AI safely to existing systems, and how to make it reliable at scale.
              </p>
              <p>
                Navirax AI was founded to close that gap. We are bringing together AI, software engineering, automation,
                cloud and data expertise in one company, so clients can move from idea to production with a single,
                accountable partner.
              </p>
              <p>
                We are at the beginning of that journey. This website marks our public launch, and we are now opening
                conversations with businesses, startups and partners who want to build what comes next.
              </p>
            </Reveal>
          </div>
          <Reveal className="about-visual" delay={150}>
            <div className="about-visual-inner">
              <NMark size={200} animated />
              <span className="ring-pulse" />
              <span className="ring-pulse r2" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="pillars-title">
        <div className="container">
          <SectionHeading id="pillars-title" align="center" eyebrow="What drives us" title="Vision, mission and philosophy" />
          <ul className="grid grid-3" role="list">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.label} delay={i * 80}>
                <SpotlightCard as="div">
                  <span className="card-icon">
                    <Icon name={p.icon} />
                  </span>
                  <p className="card-label">{p.label}</p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading
            id="values-title"
            eyebrow="Our values"
            title="The standards we are building on"
            lead="These values shape how we hire, how we engineer and how we work with every client and partner."
          />
          <ul className="grid grid-4" role="list">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 70}>
                <SpotlightCard as="div">
                  <span className="card-icon">
                    <Icon name={v.icon} />
                  </span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="founder-title">
        <div className="container founder">
          <Reveal className="founder-photo">
            <Image
              src={founder.photo}
              alt={`${founder.name}, ${founder.role} of ${siteConfig.name}`}
              width={599}
              height={900}
              sizes="(max-width: 900px) 80vw, 400px"
            />
            <span className="founder-frame" aria-hidden="true" />
          </Reveal>
          <Reveal className="founder-copy" delay={120}>
            <p className="eyebrow">Meet the founder</p>
            <h2 id="founder-title">{founder.name}</h2>
            <p className="founder-role">
              {founder.role}, {siteConfig.name}
            </p>
            <p className="founder-bio">{founder.bio}</p>
            <h3 className="mini-title">How Abhishek works with you</h3>
            <ul className="founder-remit">
              <li><Icon name="eye" size={18} />Listens first and takes time to understand your business</li>
              <li><Icon name="users" size={18} />Designs the solution together with you, not for you</li>
              <li><Icon name="shield" size={18} />Stays accountable from kickoff to long-term support</li>
            </ul>
            <div className="founder-actions">
              <ButtonLink href="/contact" arrow>
                Start a conversation
              </ButtonLink>
              <a className="btn btn-secondary" href={founder.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={18} />
                <span className="btn-label">Connect on LinkedIn</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Let's shape the future of your business together." />
    </>
  );
}
