import type { Faq } from './faqs';

export interface Lesson {
  slug: string;
  name: string;
  shortName: string;
  /** Price line shown on cards, e.g. "From £45/hr". Empty if price on enquiry. */
  priceLabel: string;
  /** For AggregateOffer schema. Omit when price is on enquiry. */
  priceFrom?: number;
  summary: string;
  /** 40 to 60 word direct answer that opens the page */
  directAnswer: string;
  covered: string[];
  detail: string[];
  /** Optional chess curriculum, grouped by stage of the game. */
  curriculum?: { stage: string; items: string[] }[];
  faqs: Faq[];
}

export const lessons: Lesson[] = [
  {
    slug: 'private-chess-lessons',
    name: 'Private chess lessons in London',
    shortName: 'Private lessons',
    priceLabel: 'From £45/hr',
    priceFrom: 45,
    summary:
      'One to one lessons at your home, a cafe, pub or library, anywhere in London.',
    directAnswer:
      'Chelsea Chess teaches one to one chess lessons across London, at your home, a local cafe, pub or library, from £45 an hour. Lessons are tailored to you, from complete beginner to tournament competitor, covering strategy, openings, middlegame tactics and endgame play.',
    covered: [
      'Structured lessons at your own pace',
      'Openings, middlegame tactics and endgame mastery',
      'Coaching for children and adults',
      'Tournament preparation',
      'At your home, a cafe, pub or library',
    ],
    detail: [
      'Whether you are a beginner, an intermediate player or an aspiring tournament competitor, our one to one lessons are tailored to you. You learn at your own pace with structured lessons focused on strategy, openings, middlegame tactics and endgame mastery.',
      'We teach in person across the whole of London, including Westminster, Kensington and Chelsea, Islington, Southwark, Hackney, Wandsworth, Hammersmith and Fulham, and beyond. Lessons happen wherever suits you, at home, a local cafe, a pub or a library.',
    ],
    faqs: [
      {
        question: 'How much do private chess lessons cost?',
        answer:
          'In person lessons start from £45 an hour. Contact us and we will pair you with the right coach for your level and goals.',
      },
      {
        question: 'Where do private lessons take place?',
        answer:
          'Anywhere that suits you in London, at your home, a local cafe, a pub or a library. We cover the whole of London.',
      },
      {
        question: 'Can complete beginners take private lessons?',
        answer:
          'Yes. Our coaches teach everyone from complete beginners to tournament competitors, children and adults alike.',
      },
    ],
  },
  {
    slug: 'online-chess-lessons',
    name: 'Online chess lessons',
    shortName: 'Online lessons',
    priceLabel: 'From £38/hr',
    priceFrom: 38,
    summary:
      'Live one to one lessons over Google Meet and Lichess, from anywhere in the world.',
    directAnswer:
      'Chelsea Chess teaches live online chess lessons from £38, over Google Meet using Lichess.org. You see your coach’s board in real time, solve puzzles together and get personal feedback as you play. Lessons suit children and adults, from complete beginners to advanced players, anywhere in the world.',
    covered: [
      'Live lessons over Google Meet with Lichess.org',
      'Warm up puzzles and game analysis',
      'Openings, tactics and endgames',
      'Homework and practice challenges',
      'Flexible scheduling across time zones',
    ],
    detail: [
      'Our online lessons are taught live via Google Meet, using tools like Lichess.org to share boards, annotate games and solve puzzles together. You see your coach’s screen in real time and get personal feedback as you play and learn.',
      'All you need is a computer or tablet with internet, a free Lichess account (we can help you set one up) and a quiet space for 45 to 60 minutes. A typical lesson includes warm up puzzles, coaching on key areas, game analysis together and practice challenges to work on before next time.',
    ],
    faqs: [
      {
        question: 'How do online chess lessons work?',
        answer:
          'We use Google Meet for video calls and Lichess.org as our interactive chess board. Your coach can move pieces with you in real time, share their screen and guide you through tactics, openings and full games.',
      },
      {
        question: 'Are online lessons suitable for beginners?',
        answer:
          'Yes. Our coaches are experienced at teaching complete beginners online, both adults and children. We start with the basics and build confidence at your pace.',
      },
      {
        question: 'What if I live in a different time zone?',
        answer:
          'We have flexible scheduling and multiple coaches, so we can usually find a time that works wherever you are in the world.',
      },
      {
        question: 'How long are lessons and how often should I have them?',
        answer:
          'Lessons are typically 45 or 60 minutes. Most students learn fastest with one session per week plus some light practice in between.',
      },
    ],
  },
  {
    slug: 'chess-lessons-for-children',
    name: 'Chess lessons for children',
    shortName: 'For children',
    priceLabel: 'From £38',
    priceFrom: 38,
    summary: 'Fun, engaging lessons for children from age 4, in person or online.',
    directAnswer:
      "Chelsea Chess teaches children from as young as 4, with fun and engaging lessons tailored to their age and level, in person across London or online. Chess builds memory, concentration and problem solving, teaches patience and sportsmanship, and can even improve performance in maths and reading.",
    covered: [
      'Lessons tailored to your child’s age and level',
      'Builds memory, concentration and problem solving',
      'Teaches patience, strategy and sportsmanship',
      'In person across London or online',
    ],
    curriculum: [
      {
        stage: 'Opening',
        items: [
          'Learning all the pieces and how they move',
          'Opening principles',
          'Keeping the king safe',
          'A first opening repertoire',
        ],
      },
      {
        stage: 'Middlegame',
        items: [
          'Making a plan',
          'Pawn breaks',
          'Early checkmates',
          'Tactics: pins, forks, sacrifices and more',
        ],
      },
      {
        stage: 'Endgame',
        items: [
          'Piece checkmates',
          'Checkmating patterns',
          'Pawn endgame strategy',
          'Opposition and stalemate',
        ],
      },
    ],
    detail: [
      'Chess is more than a game. It is a powerful learning tool that builds skills your child will use for life. We specialise in teaching children from as young as 4, with fun and engaging lessons tailored to their age and level.',
      'Chess enhances memory, concentration and problem solving, and teaches patience, strategic thinking and sportsmanship. It can also improve academic performance, particularly in maths and reading, as it promotes logical reasoning. There is a reason chess is taught in the school curriculum.',
    ],
    faqs: [
      {
        question: 'What age can children start chess lessons?',
        answer:
          'We teach children from as young as 4, with lessons tailored to their age and level.',
      },
      {
        question: 'How does chess help my child?',
        answer:
          'Chess builds memory, concentration and problem solving, and teaches patience and strategic thinking. It can also support performance in maths and reading.',
      },
      {
        question: 'Are children’s lessons in person or online?',
        answer:
          'Both. Lessons run in person across London or online, whichever suits your family.',
      },
    ],
  },
  {
    slug: 'adult-chess-lessons',
    name: 'Chess lessons for adults',
    shortName: 'For adults',
    priceLabel: 'From £38',
    priceFrom: 38,
    summary: 'Learn or improve as an adult, from opening principles to endgame technique.',
    directAnswer:
      "Chelsea Chess teaches adults at every level, in person across London or online. It doesn't take many lessons to get better than your average chess playing friend. Once you know a few opening principles, some middlegame strategy and the key checkmate patterns, you will be well on your way.",
    covered: [
      'Lessons for complete beginners to improvers',
      'Sharpens strategic thinking and concentration',
      'Structured around openings, middlegame and endgame',
      'In person across London or online',
    ],
    curriculum: [
      {
        stage: 'Opening',
        items: [
          'General opening principles: developing pieces and controlling the centre',
          'How to form a plan from the start',
          'Building a reliable opening repertoire',
          'Keeping the king safe: castling and pawn structure',
        ],
      },
      {
        stage: 'Middlegame',
        items: [
          'Tactics: forks, pins, skewers and more',
          'Pawn breaks to open lines and create chances',
          'Spotting early checkmates',
          'Sacrifices: giving up material for a stronger position',
        ],
      },
      {
        stage: 'Endgame',
        items: [
          'Piece checkmates with different combinations',
          'Pawn endgame strategy: promotion and zugzwang',
          'The opposition',
        ],
      },
    ],
    detail: [
      'More and more adults are learning to play chess. It sharpens strategic thinking and problem solving, and improves memory and concentration. It really does not take many lessons to become better than your average chess playing friend.',
      'Once you know a few opening principles, some middlegame strategy and the common checkmate patterns, you will be well on your way to surprising your friends at your next game. Lessons are one to one and built around the areas you want to work on.',
    ],
    faqs: [
      {
        question: 'Can I learn chess as an adult beginner?',
        answer:
          'Yes. We teach complete beginners as well as improvers. It does not take many lessons to get better than most casual players.',
      },
      {
        question: 'How much are adult chess lessons?',
        answer:
          'From £38 an hour online and from £45 an hour in person, one to one.',
      },
    ],
  },
  {
    slug: 'grandmaster-coaching',
    name: 'Grandmaster coaching',
    shortName: 'Grandmaster coaching',
    priceLabel: 'On enquiry',
    summary:
      'Train with GM Ravi Haria, for ambitious club players and tournament competitors.',
    directAnswer:
      'Chelsea Chess offers Grandmaster coaching with GM Ravi Haria, who has represented England at the Olympiad, the European Team Championships and the FIDE World Cup. Sessions cover advanced opening preparation, strategic mastery, tactical precision and professional game analysis, for ambitious club players, tournament competitors and aspiring titled players.',
    covered: [
      'Advanced opening preparation built around your style',
      'Strategic mastery and long term planning',
      'Tactical precision and calculation training',
      'Professional game analysis and match preparation',
    ],
    detail: [
      'Learning from a Grandmaster gives you insight into the most advanced strategies, deep positional understanding and expert game preparation. Our Grandmaster coaching is led by GM Ravi Haria, who has represented England at the Olympiad, the European Team Championships and the FIDE World Cup, and has published two chess books on building an opening repertoire.',
      'Sessions suit ambitious club players, tournament competitors and aspiring titled players. One of Ravi’s former students recently became the youngest ever British player to achieve the Grandmaster title.',
    ],
    faqs: [
      {
        question: 'Who is Grandmaster coaching for?',
        answer:
          'Ambitious club players, tournament competitors and aspiring titled players who want to train at the highest level.',
      },
      {
        question: 'Who teaches the Grandmaster sessions?',
        answer:
          'GM Ravi Haria, who has represented England at the Olympiad, the European Team Championships and the FIDE World Cup, and has published two chess books.',
      },
    ],
  },
  {
    slug: 'chess-in-schools',
    name: 'Chess in schools',
    shortName: 'Chess in schools',
    priceLabel: 'On enquiry',
    summary:
      'Lunchtime clubs, after school activities and enrichment programmes for schools.',
    directAnswer:
      'Chelsea Chess works with schools to make chess fun, social and easy to run. We offer flexible sessions that fit your timetable, whether a lunchtime club, an after school activity or part of a wider enrichment programme, designed to be inclusive and engaging for all ages and abilities.',
    covered: [
      'Lunchtime and after school clubs',
      'Enrichment programme sessions',
      'Inclusive and engaging for all abilities',
      'Flexible around your timetable',
    ],
    detail: [
      'We work with schools to make chess fun, social and easy to run. Sessions fit around your timetable, whether that is a lunchtime club, an after school activity or part of a wider enrichment programme.',
      'Our aim is to help students develop focus, creativity and confidence through the game. Sessions are designed to be inclusive and engaging for all ages and abilities, with an emphasis on learning through play.',
    ],
    faqs: [
      {
        question: 'What formats do school chess sessions take?',
        answer:
          'Lunchtime clubs, after school activities or sessions within a wider enrichment programme, whatever fits your school’s timetable.',
      },
      {
        question: 'Do pupils need chess experience to join?',
        answer:
          'No. Sessions are designed to be inclusive and engaging for all ages and abilities, with an emphasis on learning through play.',
      },
    ],
  },
  {
    slug: 'corporate-chess-clubs',
    name: 'Corporate chess clubs',
    shortName: 'Corporate clubs',
    priceLabel: 'On enquiry',
    summary:
      'Workshops, weekly clubs and tournaments that train strategic thinking at work.',
    directAnswer:
      'Chelsea Chess runs corporate chess clubs that train strategic thinking at work. We bring the boards, the coaches and the fun, in person or online, from one off workshops to weekly clubs and tournament events, run by experienced DBS checked coaches who adapt to your team’s level.',
    covered: [
      'One off workshops, weekly clubs or tournaments',
      'In person or online',
      'Beginners to advanced players',
      'DBS checked, experienced coaches',
      'Team building, wellbeing and lunch and learn sessions',
    ],
    detail: [
      'Chess is one of the best ways to train your brain for strategic thinking. Each move encourages employees to plan ahead, weigh options and anticipate consequences, the same skills that drive success in business.',
      'We keep it simple: we bring the boards, the coaches and the fun. Sessions run in person or online, suit complete beginners through to advanced players, and work as one off workshops, weekly clubs or tournament events. Perfect for team building days, employee wellbeing programmes, lunch and learn sessions and after work socials.',
    ],
    faqs: [
      {
        question: 'Do employees need to know chess already?',
        answer:
          'No. Sessions suit complete beginners to advanced players, and coaches adapt to your team’s level.',
      },
      {
        question: 'Can corporate sessions run online?',
        answer:
          'Yes. Sessions can run in person or online, as one off workshops, weekly clubs or tournament events.',
      },
    ],
  },
];

export const getLesson = (slug: string) => lessons.find((l) => l.slug === slug);
