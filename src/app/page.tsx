import type { Metadata } from 'next';
import Image from 'next/image';
import { Tilt3D } from "@/components/visuals/Tilt3D";
import { PlatformVisual } from '@/components/visuals/PlatformVisual';
import { platform } from '@/content/platform';
import { siteConfig } from '@/config/site';
import { CtaBand } from '@/components/layout/CtaBand';
import { Integrated } from '@/components/sections/Integrated';
import { Commitments } from "@/components/sections/Commitments";
import { Highlights } from "@/components/sections/Highlights";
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
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({ path: '/' });

const capabilities = [
  'Agentic AI',
  'Generative AI',
  'AI Assistants & Chatbots',
  'Document AI & OCR',
  'RAG Knowledge Systems',
  'Workflow Automation',
  'Web & Mobile Apps',
  'Portals, CRM & ERP',
  'API Integrations',
  'Legacy Modernization',
  'AWS Cloud',
  'CI/CD & Docker',
  'Monitoring & Support'
];

export default function HomePage() {
  const { founder } = siteConfig;
  return (
    <>
      <HomeHero />

      <Marquee items={capabilities} />

      {/* Flagship platform */}
      <section className="section" aria-labelledby="flagship-title">
        <div className="container flagship">
          <div>
            <SectionHeading
              id="flagship-title"
              eyebrow="Our flagship platform"
              title={
                <>
                  Meet <span className="text-gradient">{platform.name}</span>
                </>
              }
              lead={`${platform.tagline} A low-code platform that brings visual process design, AI, rules and integrations together, for any business and any process.`}
            />
            <Reveal delay={100}>
              <ul className="check-list">
                <li><Icon name="check" size={18} />Visual BPMN process studio</li>
                <li><Icon name="check" size={18} />Workflow engine for long-running processes</li>
                <li><Icon name="check" size={18} />Rules, decision tables and document AI</li>
                <li><Icon name="check" size={18} />Integrations, operations console and audit trail</li>
              </ul>
              <div className="flagship-actions">
                <ButtonLink href="/platform" arrow>
                  Explore {platform.name}
                </ButtonLink>
                <ButtonLink href={`/contact?service=${platform.slug}`} variant="secondary">
                  Request a Demo
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <Tilt3D className="tilt-wrap" max={6}>
              <PlatformVisual compact />
            </Tilt3D>
          </Reveal>
        </div>
      </section>

      <Highlights />

      {/* Introduction */}
      <section className="section section-alt" id="intro" aria-labelledby="intro-title">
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
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-top">
            <SectionHeading
              id="services-title"
              eyebrow="What we do"
              title="Three pillars. One technology partner."
              lead="AI that makes operations intelligent, software that runs the business, and cloud that keeps it secure and scalable."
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

      <Integrated alt />

      <Commitments />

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

      {/* Who you'll work with */}
      <section className="section section-alt" aria-labelledby="leader-title">
        <div className="container">
          <Reveal className="leader-strip">
            <Image src={founder.photo} alt={`${founder.name}, ${founder.role}, Navirax AI`} width={96} height={96} />
            <div>
              <p className="eyebrow">Who you&apos;ll work with</p>
              <h3 id="leader-title">{founder.name}</h3>
              <p className="founder-role">{founder.role}</p>
              <p>
                At Navirax AI you work directly with the person who designs your solution. Abhishek listens first,
                shapes the approach together with you, and stays accountable from the first conversation to long after
                launch.
              </p>
            </div>
            <div className="leader-actions">
              <ButtonLink href="/contact" arrow>
                Start a conversation
              </ButtonLink>
              <ButtonLink href="/about" variant="ghost" arrow>
                About Navirax AI
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
