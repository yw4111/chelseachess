import type { Faq } from './faqs';

export interface Club {
  slug: string;
  name: string;
  shortName: string;
  ageLabel: string;
  schedule: string;
  venue: string;
  priceLabel: string;
  priceLow?: number;
  priceHigh?: number;
  summary: string;
  directAnswer: string;
  detail: string[];
  faqs: Faq[];
}

export const clubs: Club[] = [
  {
    slug: 'childrens-chess-club-5-10',
    name: 'Children’s chess club (5 to 10 years)',
    shortName: 'Kids club (5-10)',
    ageLabel: 'Ages 5-10',
    schedule: 'Sundays, 11:30am to 12:30pm',
    venue: 'Marlborough Primary School, Draycott Avenue, SW3 3AP',
    priceLabel: '£30 session, £25 in a block',
    priceLow: 25,
    priceHigh: 30,
    summary:
      'Weekly Sunday morning club in Chelsea for children aged 5 to 10.',
    directAnswer:
      'Chelsea Chess runs a weekly children’s chess club on Sunday mornings, 11:30am to 12:30pm, at Marlborough Primary School in Chelsea. It suits children aged 5 to 10 who know how the pieces move. Sessions are £30 one off or £25 each when booked as a block.',
    detail: [
      'Sessions help children learn chess in a structured, supportive and fun environment, whether they are brand new to the game or already playing confidently.',
      'The club suits children aged 5 to 10 who already have a basic understanding of how the pieces move and how a game works. If you are unsure whether your child is ready, contact us and we will help you decide. Bookings close 48 hours before each session so we can plan groups and staffing.',
    ],
    faqs: [
      {
        question: 'How much does the children’s chess club cost?',
        answer:
          'Sessions are £30 as a one off, or £25 per session when booked as a block for the half term.',
      },
      {
        question: 'Does my child need to know chess already?',
        answer:
          'The club suits children aged 5 to 10 who already know how the pieces move and how a game works. If you are unsure, get in touch and we will advise.',
      },
      {
        question: 'When and where does the club run?',
        answer:
          'Sunday mornings, 11:30am to 12:30pm, at Marlborough Primary School, Draycott Avenue, SW3 3AP. Bookings close 48 hours before each session.',
      },
    ],
  },
  {
    slug: 'chess-club-11-18',
    name: 'Chess club (11 to 18 years)',
    shortName: 'Teens club (11-18)',
    ageLabel: 'Ages 11-18',
    schedule: 'Thursdays, 5:30pm to 6:30pm',
    venue: 'Chelsea Library, Chelsea Old Town Hall, King’s Rd, SW3 5EZ',
    priceLabel: '£30 session, £25 in a block',
    priceLow: 25,
    priceHigh: 30,
    summary:
      'Weekly Thursday evening club at Chelsea Old Town Hall for ages 11 to 18.',
    directAnswer:
      'Chelsea Chess runs a weekly chess club for ages 11 to 18 on Thursday evenings, 5:30pm to 6:30pm, at Chelsea Library in Chelsea Old Town Hall. Sessions build tactical awareness, strategic thinking and confidence in competitive play. £30 one off or £25 per session in a block.',
    detail: [
      'Sessions focus on developing stronger tactical awareness, strategic thinking and confidence in competitive play, all within a structured, supportive and engaging environment.',
      'The group is ideal for young players who are comfortable playing full games independently and are ready to deepen their understanding beyond the basics. Bookings close 48 hours before each session so we can plan groups and staffing.',
    ],
    faqs: [
      {
        question: 'Who is the 11 to 18 club for?',
        answer:
          'Young players who are comfortable playing full games independently and want to build tactical awareness, strategy and competitive confidence.',
      },
      {
        question: 'When and where does it run?',
        answer:
          'Thursday evenings, 5:30pm to 6:30pm, at Chelsea Library, Chelsea Old Town Hall, King’s Rd, SW3 5EZ.',
      },
    ],
  },
  {
    slug: 'adult-chess-club',
    name: 'Adult chess club at The Cadogan Arms',
    shortName: 'Adult club night',
    ageLabel: 'Adults',
    schedule: 'Monthly pub night',
    venue: 'The Cadogan Arms, Chelsea',
    priceLabel: '£5 ticket',
    priceLow: 5,
    priceHigh: 5,
    summary:
      'A relaxed monthly evening of chess, drinks and good company in Chelsea.',
    directAnswer:
      'Chelsea Chess hosts a monthly adult chess club night at The Cadogan Arms in Chelsea, a relaxed evening of chess, drinks and good company. Tickets are £5 and spots are limited, so booking is essential. Complete beginners and experienced players both fit right in.',
    detail: [
      'Join us once a month for a pub night at The Cadogan Arms, a relaxed evening of chess, drinks and good company. Whether you are brand new or already play, you will fit right in.',
      'Friendly coaches are around if you want help, and plenty of people come on their own, so it is easy to get started. Tickets are £5 and spots are limited, so booking is essential.',
    ],
    faqs: [
      {
        question: 'Do I need to be good at chess to come along?',
        answer:
          'Not at all. Complete beginners and experienced players both fit right in, and friendly coaches are around if you want help.',
      },
      {
        question: 'Can I come on my own?',
        answer:
          'Yes. Plenty of people come alone, so it is easy to get started. Tickets are £5 and booking is essential as spots are limited.',
      },
    ],
  },
];

export const getClub = (slug: string) => clubs.find((c) => c.slug === slug);
