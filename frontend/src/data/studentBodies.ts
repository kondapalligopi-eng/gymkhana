export type EventCategory = {
  name: string;
  emoji: string;
  tint: string;
  blurb: string;
};

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    name: 'Sports',
    emoji: '🏏',
    tint: 'from-saffron-200 to-saffron-300',
    blurb: 'Cricket, kabaddi, volleyball, kho-kho — tournaments and friendly matches.',
  },
  {
    name: 'Culturals',
    emoji: '🥁',
    tint: 'from-court-100 to-court-200',
    blurb: 'Festivals, folk dance, drama, harikatha and music nights.',
  },
];
