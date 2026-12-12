import type { Metadata } from 'next';
import { CtaBand } from '@/components/layout/CtaBand';
import { GridFloor } from "@/components/visuals/GridFloor";
import { NeuralCanvas } from '@/components/visuals/NeuralCanvas';
import { Tilt3D } from "@/components/visuals/Tilt3D";
import { PlatformDemo } from '@/components/visuals/PlatformDemo';
import { PlatformVisual } from '@/components/visuals/PlatformVisual';
import { AgentNetwork } from '@/components/visuals/AgentNetwork';
import { ExtensionVisual } from '@/components/visuals/ExtensionVisual';
import { OpsDashboard } from '@/components/visuals/OpsDashboard';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { exampleAgents, extensibility, platform, platformModules, platformPillars, platformUseCases } from "@/content/platform";
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `${platform.name} – Intelligent Process Automation Platform`,
  description:
    'Navirax Flow is a low-code platform to design, automate and run any business process, with a visual BPMN studio, workflow engine, rules and decision tables, document AI, integrations and an operations console.',
  path: '/platform'
});

const demoHref = `/contact?service=${platform.slug}`;

export default function PlatformPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero platform-hero" aria-labelledby="page-title">
        <NeuralCanvas density={0.5} />
        <div className="hero-grid-bg" aria-hidden="true" />
      <GridFloor />
        <div className="container platform-hero-inner">
          <div>
            <p className="badge anim-in">
              <span className="badge-dot" />
              {platform.status}
            </p>
            <p className="eyebrow anim-in">Our flagship platform</p>
            <h1 id="page-title" className="anim-in" style={{ animationDelay: '80ms' }}>
              <span className="text-gradient">{platform.name}</span>
              <br />
              {platform.tagline}
            </h1>
            <p className="lead anim-in" style={{ animationDelay: '160ms' }}>
              {platform.summary}
            </p>
            <div className="hero-actions anim-in" style={{ animationDelay: '240ms' }}>
              <ButtonLink href={demoHref} size="lg" arrow>
                Request a Demo
              </ButtonLink>
              <ButtonLink href="#demo" variant="secondary" size="lg">
                ▶ Watch the Demo
              </ButtonLink>
            </div>
          </div>
          <div className="anim-in" style={{ animationDelay: '300ms' }}>
            <Tilt3D className="tilt-wrap" max={6}>
              <PlatformVisual />
            </Tilt3D>
          </div>
        </div>
      </section>

      {/* Demo */}
      <section className="section section-alt demo-section" id="demo" aria-labelledby="demo-title">
        <div className="container">
          <SectionHeading
            id="demo-title"
            align="center"
            eyebrow="Platform demo"
            title={
              <>
                See {platform.name} <span className="text-gradient">in action</span>
              </>
            }
            lead="Follow one process from a blank canvas to live operations: design, configure, build forms, deploy, run and operate."
          />
          <Reveal>
            <PlatformDemo />
          </Reveal>
          <p className="demo-note">
            Illustrative walkthrough using a sample Loan Origination process and fictional data.{' '}
            <a href={demoHref} className="link-inline">Request a live demo</a> to see it on your own process.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="section" aria-labelledby="pillars-title">
        <div className="container">
          <SectionHeading
            id="pillars-title"
            align="center"
            eyebrow="One platform, end to end"
            title="From idea to automated process"
            lead="Navirax Flow covers the full lifecycle of a business process in one place, so nothing falls between tools."
          />
          <ol className="pillars">
            {platformPillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90} className="pillar">
                <span className="pillar-step">{String(i + 1).padStart(2, '0')}</span>
                <span className="card-icon">
                  <Icon name={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* AI Agent Studio */}
      <section className="section section-alt" aria-labelledby="agents-title">
        <div className="container split split-visual">
          <div>
            <SectionHeading
              id="agents-title"
              eyebrow="AI Agent Studio"
              title={
                <>
                  As many AI agents as your business <span className="text-gradient">needs</span>
                </>
              }
              lead="Every agent gets a clear role, the tools it may use, the knowledge it can draw on and the guardrails it must respect. The orchestrator coordinates them inside your processes, alongside people and systems."
            />
            <Reveal delay={100}>
              <ul className="check-list">
                <li><Icon name="check" size={18} />No limit on the number of agents</li>
                <li><Icon name="check" size={18} />Agents use tools, APIs, rules and workflows</li>
                <li><Icon name="check" size={18} />Hand-offs between agents and to humans</li>
                <li><Icon name="check" size={18} />Every agent action logged and explainable</li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <AgentNetwork />
          </Reveal>
        </div>
      </section>

      {/* Modules */}
      <section className="section" id="modules" aria-labelledby="modules-title">
        <div className="container">
          <SectionHeading
            id="modules-title"
            eyebrow="Platform modules"
            title="Everything needed to automate at enterprise scale"
            lead="Eight integrated modules that work together out of the box, or can be adopted one at a time."
          />
          <ul className="grid grid-3 module-grid" role="list">
            {platformModules.map((m, i) => (
              <Reveal as="li" key={m.title} delay={(i % 3) * 80}>
                <SpotlightCard as="div">
                  <span className="card-icon">
                    <Icon name={m.icon} />
                  </span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <ul className="mini-list">
                    {m.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
            <Reveal as="li" delay={160}>
              <div className="card module-cta">
                <h3>See it on your process</h3>
                <p>Share one process you want to automate and we will show you how it runs on {platform.name}.</p>
                <ButtonLink href={demoHref} arrow>
                  Request a Demo
                </ButtonLink>
              </div>
            </Reveal>
          </ul>
        </div>
      </section>

      {/* Extensibility */}
      <section className="section section-alt" aria-labelledby="ext-title">
        <div className="container split split-visual">
          <Reveal className="order-visual">
            <ExtensionVisual />
          </Reveal>
          <div>
            <SectionHeading
              id="ext-title"
              eyebrow="Extensible by design"
              title="Missing a feature? We build it, fast."
              lead="Navirax Flow is built to grow with your business. When you need something the platform does not have yet, we add it, so you are never limited by the product."
            />
            <ul className="ext-list">
              {extensibility.map((e, i) => (
                <Reveal as="li" key={e.title} delay={i * 80}>
                  <span className="card-icon">
                    <Icon name={e.icon} size={20} />
                  </span>
                  <div>
                    <h3>{e.title}</h3>
                    <p>{e.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="section" aria-labelledby="uses-title">
        <div className="container">
          <SectionHeading
            id="uses-title"
            align="center"
            eyebrow="Built for any business"
            title="If it has steps, rules and people, it can run on Navirax Flow"
            lead="The platform is industry-neutral. Each process is configured, not custom-coded, so the same foundation serves every sector."
          />
          <ul className="usecase-grid" role="list">
            {platformUseCases.map((u, i) => (
              <Reveal as="li" key={u.industry} delay={(i % 4) * 70} className="usecase">
                <Icon name={u.icon} size={22} />
                <div>
                  <h3>{u.industry}</h3>
                  <p>{u.examples}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why */}
      <section className="section section-alt" aria-labelledby="why-title">
        <div className="container split split-visual">
          <div>
            <SectionHeading
              id="why-title"
              eyebrow="Why Navirax Flow"
              title="Change the process, not the code"
              lead="Most automation projects stall because every change needs a developer. Navirax Flow separates process, rules and integrations from code, so the business can evolve at its own pace."
            />
            <Reveal className="why-list" delay={120}>
              <ul className="check-list">
                <li><Icon name="check" size={18} />Launch new processes in days, not months</li>
                <li><Icon name="check" size={18} />Business teams own rules and decisions</li>
                <li><Icon name="check" size={18} />AI and people work in the same flow</li>
                <li><Icon name="check" size={18} />Every step and decision is auditable</li>
                <li><Icon name="check" size={18} />Cloud or on-premise deployment</li>
                <li><Icon name="check" size={18} />Open BPMN standard, no proprietary lock-in</li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <Tilt3D className="tilt-wrap" max={5}>
              <OpsDashboard />
            </Tilt3D>
          </Reveal>
        </div>
      </section>

      {/* Ownership notice */}
      <section className="section platform-notice-section" aria-label="About this platform">
        <div className="container">
          <Reveal className="note-box">
            <Icon name="shield" size={20} />
            <p>{platform.ownership}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={`Be among the first to build on ${platform.name}.`}
        text="Early-access partners get hands-on onboarding and a direct line to the team building the platform."
      />
    </>
  );
}
