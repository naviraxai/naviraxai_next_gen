import Link from 'next/link';
import { industries } from '@/content/industries';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';

export function IndustryChips() {
  return (
    <Reveal as="ul" className="chips" >
      {industries.map((ind) => (
        <li key={ind.slug}>
          <Link href={`/industries#${ind.slug}`} className="chip">
            <Icon name={ind.icon} size={18} />
            {ind.name}
          </Link>
        </li>
      ))}
    </Reveal>
  );
}
