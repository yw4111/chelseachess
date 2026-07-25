// The Chelsea Chess coaching team, as published on the live site's Team page.
// Bios are condensed from each coach's own words. Nothing invented.
export interface Coach {
  slug: string;
  name: string;
  role: string;
  founder?: boolean;
  /** Short factual highlights, from the site */
  highlights: string[];
  bio: string;
}

export const coaches: Coach[] = [
  {
    slug: 'cosima',
    name: 'Cosima',
    role: 'Founder and chess coach',
    founder: true,
    highlights: [
      'Represented England at World and European Championships (ages 10-18)',
      '3x British Champion for her age',
      '10 years of teaching experience, ages 5 to 60',
    ],
    bio: 'Cosima started playing chess aged 5 and represented England at World and European Chess Championships from ages 10 to 18, winning the British Championship for her age three times. She has 10 years of experience teaching students from beginners to advanced players, including large group teaching with Sussex Junior Chess and Somerset County Chess.',
  },
  {
    slug: 'ravi',
    name: 'Ravi Haria',
    role: 'Grandmaster and coach',
    highlights: [
      'Chess Grandmaster',
      'Represented England at the Olympiad, European Team Championships and FIDE World Cup',
      'Author of two chess books',
    ],
    bio: 'Ravi is a chess Grandmaster who has represented England at the Olympiad, the European Team Championships and the FIDE World Cup, and has published two chess books on building a flexible and ambitious opening repertoire. He has coached students of all levels since the age of 13, and one former student recently became the youngest ever British player to achieve the Grandmaster title.',
  },
  {
    slug: 'akito',
    name: 'Akito',
    role: 'Chess coach',
    highlights: [
      '4x National Champion',
      'Represented England at European and World Youth Championships',
      '6 years of coaching experience',
    ],
    bio: 'Akito is a four time National Champion who has represented England at European and World Youth Championships. He has six years of coaching experience and has helped juniors go on to represent England.',
  },
  {
    slug: 'elena',
    name: 'Elena',
    role: 'Chess coach',
    highlights: [
      'French Vice-Champion Under-20',
      'French Blitz Champion Under-20',
      'Former French junior national team member',
    ],
    bio: 'Elena started playing chess at 6 and has been French Vice-Champion Under-20, French Blitz Champion Under-20 and a member of the French junior national team. She coaches children and adults, online and in person, and is currently pursuing a Master’s degree in Law.',
  },
  {
    slug: 'prem',
    name: 'Prem',
    role: 'Chess coach',
    highlights: [
      'Over a decade of competitive experience',
      'National championships in India',
    ],
    bio: 'Prem is a competitive player with over a decade of experience, including national championships in India and multiple tournament medals. He enjoys helping others learn the game and making chess fun.',
  },
  {
    slug: 'sam',
    name: 'Sam',
    role: 'Chess coach',
    highlights: [
      'Represented the UK at the NATO Chess Championships',
      'Playing since age 3',
    ],
    bio: 'Sam has played chess since he was three years old and was selected to represent the United Kingdom at the NATO Chess Championships. Now settled in London, he coaches with a focus on sharing his lifelong love of the game.',
  },
  {
    slug: 'jamie',
    name: 'Jamie',
    role: 'Chess coach',
    highlights: [
      'Coached in London and New York',
      'Former President, Edinburgh University Chess Society',
    ],
    bio: 'Jamie has taught beginner and early intermediate players in both London and New York, focusing on building confidence, improving fundamentals and making chess genuinely enjoyable. He is the former President of the Edinburgh University Chess Society.',
  },
  {
    slug: 'lorenzo',
    name: 'Lorenzo',
    role: 'Chess coach',
    highlights: ['Personalised, supportive coaching style'],
    bio: 'Lorenzo’s coaching focuses on fostering a love for the game while building strong foundations, adapting his teaching to each student. For beginners he focuses on the basics, while more advanced students work on strategy and tactics, with regular feedback throughout.',
  },
  {
    slug: 'matthew',
    name: 'Matthew',
    role: 'Chess coach',
    highlights: ['Ran a school chess club', 'Exploratory coaching style'],
    bio: 'Matthew began playing competitively two years ago and ran the chess club at his secondary school. He coaches in an exploratory way, investigating move options in depth and reasoning through them, so students have fun while building critical and strategic thinking.',
  },
  {
    slug: 'lasega',
    name: 'Lasega',
    role: 'Chess coach',
    highlights: ['Tutoring background', 'Focus on beginners'],
    bio: 'Lasega combines a background in tutoring with a growing passion for chess, bringing the basic principles to beginners and helping new players grow to love the game.',
  },
];

export const founder = coaches.find((c) => c.founder) ?? coaches[0];
