import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  id?: string;
}

export function SectionHeading({ eyebrow, title, lead, align = 'left', as: Tag = 'h2', id }: Props) {
  return (
    <Reveal className={`section-heading ${align === 'center' ? 'is-center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id}>{title}</Tag>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}
