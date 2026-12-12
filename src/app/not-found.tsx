import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/Button';
import { NeuralCanvas } from '@/components/visuals/NeuralCanvas';
import { NMark } from '@/components/visuals/NMark';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <NeuralCanvas density={0.5} />
      <div className="container page-hero-inner is-center">
        <NMark size={88} animated />
        <p className="eyebrow">Error 404</p>
        <h1>This page could not be found.</h1>
        <p className="lead">The link may be outdated, or the page may have moved.</p>
        <div className="hero-actions is-center">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
