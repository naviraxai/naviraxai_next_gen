import type { ReactNode } from 'react';
import { GridFloor } from "@/components/visuals/GridFloor";
import { NeuralCanvas } from '@/components/visuals/NeuralCanvas';

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}

/** Hero banner used at the top of every inner page. */
export function PageHero({ eyebrow, title, lead, children }: Props) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <NeuralCanvas density={0.55} />
      <div className="hero-grid-bg" aria-hidden="true" />
      <GridFloor />
      <div className="container page-hero-inner">
        <p className="eyebrow anim-in">{eyebrow}</p>
        <h1 id="page-title" className="anim-in" style={{ animationDelay: '80ms' }}>
          {title}
        </h1>
        <p className="lead anim-in" style={{ animationDelay: '160ms' }}>
          {lead}
        </p>
        {children && (
          <div className="anim-in" style={{ animationDelay: '240ms' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
