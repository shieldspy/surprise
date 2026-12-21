export interface FortuneItem {
  id: string;
  omen: string;
  footnote: string;
}

export const FORTUNES: readonly FortuneItem[] = [
  {
    id: 'f1',
    omen: 'Something good is probably around the corner.',
    footnote: 'Keep an eye out for the small wins today.',
  },
  {
    id: 'f2',
    omen: 'Your curiosity is going to take you somewhere interesting.',
    footnote: 'Follow whatever catches your attention next.',
  },
  {
    id: 'f3',
    omen: 'New adventures, new memories, and hopefully fewer dramatic moments.',
    footnote: 'Okay, maybe just a few dramatic moments.',
  },
  {
    id: 'f4',
    omen: 'Warning: excessive happiness detected.',
    footnote: 'Best not to fight it on your birthday.',
  },
  {
    id: 'f5',
    omen: 'Your next chapter deserves to be a good one.',
    footnote: 'Starting right here on 25 December.',
  },
  {
    id: 'f6',
    omen: 'A really good laugh is headed your way soon.',
    footnote: 'Probably when you least expect it.',
  },
];
