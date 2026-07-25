// Blog posts migrated from the live Chelsea Chess site, bylined as published
// (Cosima Keen). Dated event posts are kept as dated posts. Nothing invented.
export interface Post {
  slug: string;
  title: string;
  date: string; // ISO
  author: string;
  readMins: number;
  excerpt: string;
  body: string[];
}

export const posts: Post[] = [
  {
    slug: 'chelsea-chess-club-at-the-cadogan-arms',
    title: 'Chelsea Chess Club at The Cadogan Arms',
    date: '2026-03-19',
    author: 'Cosima Keen',
    readMins: 1,
    excerpt:
      'A great atmosphere at our Monday club night: a steady flow of players, plenty of games and a proper buzz.',
    body: [
      'Monday nights don’t have to be boring. This Monday’s Chelsea Chess Club at The Cadogan Arms had such a great atmosphere, a steady flow of people, plenty of games going, and a proper buzz for a typically quiet Monday evening.',
      'What makes it special isn’t just the chess, but how social it is. People often turn up on their own, and within minutes are chatting, playing, and completely part of it. It’s a genuinely beginner friendly club, with a mix of ages, levels and coaches.',
      'Seeing different generations come together and enjoy the game is what it’s all about.',
    ],
  },
  {
    slug: 'looking-for-kids-chess-lessons-in-london',
    title: 'Looking for kids’ chess lessons in London?',
    date: '2026-03-02',
    author: 'Cosima Keen',
    readMins: 1,
    excerpt:
      'Our weekly children’s club runs on Sunday mornings in Chelsea, now at a bright new space with a cafe for parents.',
    body: [
      'The Chelsea Chess Kids Club runs weekly sessions for children aged 5 to 10. Our weekly children’s chess club runs on Sunday mornings in Chelsea, and we’ve moved to a bright new space that’s more comfortable and even includes a cafe for the parents.',
      'A good kids’ chess club is about much more than learning how the pieces move. Our sessions are fun, social, and designed to help children grow in confidence both on and off the board. Chess also gives children a shared activity, which is wonderful for those who may be shy or not naturally drawn to team sports, as friendships and confidence form over the board.',
      'To keep sessions organised and high quality, all bookings now need to be made at least 48 hours in advance, so we can plan groups and staffing properly.',
    ],
  },
  {
    slug: 'chelsea-chess-club-is-back',
    title: 'Chelsea Chess Club is back!',
    date: '2026-01-12',
    author: 'Cosima Keen',
    readMins: 1,
    excerpt:
      'An informal, friendly chess evening with drinks, new friends and just enough competition to keep it interesting.',
    body: [
      'Looking for a fun mid week evening with drinks, new friends, and just enough competition to keep things interesting? Join us for Chelsea Chess Club Night, an informal, friendly chess evening.',
      'Whether you’re a total beginner or a seasoned player, everyone’s welcome. We provide all the boards, so just grab a drink, make a move, and see where the night takes you. You’ll find a relaxed mix of casual games, tips from local coaches, and plenty of laughs along the way. No registration needed, simply turn up, play, and meet other chess players in London.',
      'Why join our chess club? It’s a fun, social evening perfect for meeting new people, open to all levels from first timers to experts, with boards and pieces provided.',
    ],
  },
  {
    slug: 'what-to-get-a-chess-lover-for-christmas',
    title: 'What to get a chess lover for Christmas',
    date: '2025-12-15',
    author: 'Cosima Keen',
    readMins: 2,
    excerpt:
      'Buying for a chess lover is harder than it sounds. A few present ideas that actually land.',
    body: [
      'Buying a present for a chess lover is harder than it sounds. They usually already have a board, books are hit or miss, and they’ve already got the mug that says “the tears of my opponents”. If you want something that actually lands, here are a few simple ideas.',
      'A chess set that looks good at home. Most sets get put away in a drawer, so a set that doubles as something you’re happy to leave out on a shelf or coffee table makes a lovely gift.',
      'Lessons. If they’re keen to improve, a few lessons with a coach go further than another book, and we offer gift lessons you can put under the tree.',
      'And for the very youngest fans, it’s never too early. Chess themed baby clothes are perfect for future grandmasters who currently cannot sit up.',
    ],
  },
  {
    slug: 'how-to-get-better-at-chess',
    title: 'How to get better at chess (even if you’re a complete beginner)',
    date: '2025-10-10',
    author: 'Cosima Keen',
    readMins: 2,
    excerpt:
      'Top tips from the Chelsea Chess coaching team to help you make real progress, even with a few minutes a day.',
    body: [
      'So you’ve learned how the pieces move, now what? Whether you’re brand new to chess or have been playing casually for years, improving can feel like a mystery. The good news is that anyone can get better with the right structure, mindset and a bit of consistency. Here are our top tips from the Chelsea Chess coaching team.',
      '1. Learn the basics properly. The fastest improving players are usually the ones who understand why each principle exists, not just how to move the pieces. Focus on control of the centre, piece development (get your knights and bishops out early), and king safety (castle before attacking). These simple habits stop most blunders before they happen.',
      '2. Play regularly, and review your games. You learn most from the games you lose, so look back at where things went wrong rather than moving straight on to the next game.',
      '3. Practise tactics. Short daily puzzles train you to spot forks, pins and checkmates quickly, which is where most games are won and lost at club level.',
      '4. Be patient with yourself. Progress comes in steps. A few focused minutes a day beats an occasional marathon session.',
    ],
  },
  {
    slug: 'social-chess-club-night-at-the-victoria-battersea',
    title: 'Social chess club night at The Victoria, Battersea',
    date: '2025-10-10',
    author: 'Cosima Keen',
    readMins: 1,
    excerpt:
      'A relaxed, friendly chess evening in Battersea. All levels welcome, boards provided, no registration needed.',
    body: [
      'Looking for a fun mid week evening with drinks, new friends, and just enough competition to keep things interesting? Join us for a Chelsea Chess Club night, an informal, friendly chess evening in Battersea.',
      'Whether you’re a total beginner or a seasoned player, everyone’s welcome. We provide all the boards, so just grab a drink, make a move, and see where the night takes you. A relaxed mix of casual games, tips from local coaches, and plenty of laughs. No registration needed, simply turn up and play.',
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
