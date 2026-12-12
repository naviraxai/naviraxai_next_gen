import type { IconName } from '@/components/ui/Icon';

/** Client commitments, shown on Home, Services and About. */
export const commitments: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'code',
    title: 'You own what we build',
    text: 'On custom projects, ownership of the source code, designs and intellectual property passes to you, as set out in your agreement. No lock-in and no hidden licences.'
  },
  {
    icon: 'lock',
    title: 'Your data stays yours',
    text: 'Your data is used only for your project and is never sold. It is shared only with the hosting and service providers your solution needs, under confidentiality terms.'
  },
  {
    icon: 'eye',
    title: 'Transparent from day one',
    text: 'Clear scope, honest estimates, regular working demos and full access to your code repository throughout.'
  },
  {
    icon: 'users',
    title: 'We stay with you',
    text: 'After launch we can maintain, support and keep improving your solution, for as long as you need us.'
  }
];

export const commitmentsNote =
  'Building on Navirax Flow? Your processes, rules, configurations and data always remain yours.';
