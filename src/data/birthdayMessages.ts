export interface PersonalityCard {
  id: string;
  number: string;
  title: string;
  summary: string;
  hiddenNote: string;
  motif: 'heart' | 'compass' | 'curtain' | 'prism' | 'anime' | 'sunburst';
  accentColor: string;
}

export const PERSONALITY_CARDS: readonly PersonalityCard[] = [
  {
    id: 'kind-heart',
    number: '01',
    title: 'THE KIND HEART',
    summary:
      'You genuinely care about people, even in small quiet ways. That kind of warmth is rarer than you think.',
    hiddenNote: 'Thank you for always having a soft heart underneath everything else.',
    motif: 'heart',
    accentColor: '#F1B4D0',
  },
  {
    id: 'curious-mind',
    number: '02',
    title: 'THE CURIOUS MIND',
    summary:
      'You always notice details, ask unexpected questions, and want to know how things actually work.',
    hiddenNote: 'Honestly, that curious streak makes every conversation way more interesting.',
    motif: 'compass',
    accentColor: '#C4B5FD',
  },
  {
    id: 'dramatic-one',
    number: '03',
    title: 'THE DRAMATIC ONE',
    summary:
      'Nothing ever happens quietly when you react — from mild annoyance to pure excitement, there is always full expression.',
    hiddenNote: 'A little dramatic sometimes, yes — and somehow it still works for you, Weirdo.',
    motif: 'curtain',
    accentColor: '#F2D08A',
  },
  {
    id: 'unpredictable-one',
    number: '04',
    title: 'THE UNPREDICTABLE ONE',
    summary:
      'Calm one minute, ready to argue or laugh the next. Guessing your exact mood in advance is basically impossible.',
    hiddenNote: 'Even the Ghost decided to show up today — in the best mood possible, hopefully.',
    motif: 'prism',
    accentColor: '#E879F9',
  },
  {
    id: 'anime-fan',
    number: '05',
    title: 'THE ANIME FAN',
    summary:
      'A proper appreciation for great stories, dramatic scenes, and worlds with way better soundtracks than real life.',
    hiddenNote: 'Anime mode: permanently activated. Consider this your birthday episode.',
    motif: 'anime',
    accentColor: '#A78BFA',
  },
  {
    id: 'happy-moments',
    number: '06',
    title: 'THE HAPPY MOMENTS',
    summary:
      'When you are genuinely happy, everyone around you can tell right away. That bright energy is hard to miss.',
    hiddenNote: 'Hope this year gives you plenty of reasons to stay in that exact mood, Lily.',
    motif: 'sunburst',
    accentColor: '#FCD34D',
  },
];

export const MYSTERY_BOX_MESSAGES: readonly string[] = [
  'Well, hello there, Weirdo! Hope today is treating you really well so far.',
  'Happy Birthday, Lily! May today bring plenty of good food, laughs, and zero stress.',
  'Reminder: you make ordinary conversations noticeably less boring.',
  'Hair Devil has entered the celebration — and honestly, you deserve a great day.',
  'Here is to a calmer mind, brighter mornings, and lots of small things going right for you.',
  'Wishing you a birthday that actually feels special from start to finish.',
];

export const RANDOM_MESSAGE_LIST: readonly { label: string; text: string; theme: 'gold' | 'rose' | 'lavender' }[] = [
  {
    label: 'Friendly Reminder',
    text: 'Just in case nobody told you today: you are genuinely appreciated.',
    theme: 'gold',
  },
  {
    label: 'Mood Check',
    text: 'Today is officially a no-annoyance zone. Smile first, argue later.',
    theme: 'rose',
  },
  {
    label: 'Episode Note',
    text: 'Anime mode: permanently activated. Main-character energy unlocked for 25 December.',
    theme: 'lavender',
  },
  {
    label: 'Good Energy',
    text: 'May this year bring good surprises, honest people, and days you actually look forward to.',
    theme: 'gold',
  },
  {
    label: 'Quick Laugh',
    text: 'Even the Ghost showed up for cake today — that counts as a major celebration.',
    theme: 'rose',
  },
  {
    label: 'Birthday Wish',
    text: 'Keep being curious, expressive, and completely yourself — it suits you best.',
    theme: 'lavender',
  },
];

export const HIDDEN_NOTE_MESSAGE =
  'Just a quiet note behind the door: I really hope this year is kind to you and brings you lots of genuine happiness, Afreen.';

export const STAR_COLLECTOR_REWARD =
  'All three stars collected! Here is a simple wish for Afreen Qazi: may your next year be full of good moments, good laughs, and things that make you smile without even trying.';

export const SURPRISE_DISCOVERY_MESSAGE =
  'Surprise unlocked! Whether you are in a cheerful mood, a dramatic mood, or full Weirdo mode today — Happy 25th December, Afreen.';

export const CHRISTMAS_GIFT_MESSAGE =
  '25 December means double the celebration — the cozy lights of Christmas night and your birthday all in one day. Hope both feel extra warm this year.';

export const HIDDEN_FINAL_MESSAGE =
  'One last note before you close this: thank you for checking every corner of this surprise. Have a truly great birthday, Afreen! — M. Abdullah. J';

export const PERSONAL_LETTER_PARAGRAPHS: readonly string[] = [
  'Dear Afreen,',
  'Happy Birthday!',
  'I just wanted to take a moment to wish you a genuinely wonderful birthday.',
  "You're someone with a personality of your own. Your kindness, curiosity, imagination, and unpredictable little moments make you interesting to know.",
  'I hope this coming year brings you plenty of reasons to smile, new things to discover, exciting opportunities, and lots of moments worth remembering.',
  'Keep being curious, keep enjoying the things you love, and never lose the little things that make you who you are.',
  'I hope you have a wonderful birthday and an even better year ahead.',
  'Happy 25th December!',
];

export const FIFTEENTH_BIRTHDAY_REVEAL = {
  eyebrow: "AND JUST LIKE THAT... YOU'RE FINALLY 15!",
  headline: 'Happy 15th Birthday, Afreen!',
  paragraphs: [
    "Fifteen already! I hope you realise how special you are. You're honestly one of the most wonderful girls I've ever had the chance to know. You're kind, funny, curious, a little dramatic sometimes (okay, maybe more than a little), and completely your own person.",
    "Never stop being the amazing person you are. I hope 15 brings you happiness, unforgettable memories, exciting adventures, and everything you've been wishing for.",
    'You deserve the very best. Keep smiling, keep dreaming, and please never stop being your wonderfully weird self.',
    'Welcome to 15, Afreen! ❤️',
  ],
} as const;

export const FINAL_CLOSING_MESSAGE = {
  eyebrow: 'AND ONE LAST THING...',
  headline: "You're finally 15, Afreen!",
  body: "Seriously, you're one of the best people I've ever met, and I hope life gives you countless reasons to be happy. Never change the beautiful little things that make you YOU.",
  wish: 'Have the most amazing 15th birthday!',
  signOff: 'With best wishes,',
} as const;

