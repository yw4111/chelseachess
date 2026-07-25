// Chelsea Chess — brand and identity. All facts are taken from the live site
// chelseachess.co.uk. Nothing invented.
export const business = {
  name: 'Chelsea Chess',
  legalName: 'Chelsea Chess',
  founded: 2022,
  establishedLabel: 'Est. 2022',
  tagline: 'Chess lessons for all ages and levels',
  descriptionShort:
    'Chelsea Chess teaches chess to children and adults, with private lessons in South West London, online lessons worldwide, weekly children’s chess clubs in Chelsea, an adult club night, school programmes and corporate chess clubs.',
  url: 'https://chelseachess.co.uk',
  phoneDisplay: '020 3355 5451',
  phoneHref: '+442033555451',
  email: 'lessons@chelseachess.co.uk',
  // No single office address is published. Clubs run at venues in Chelsea, so
  // the location is given at area level (Chelsea, London) rather than a fake
  // street address. Owner to confirm a postal address if they want one shown.
  address: {
    addressLocality: 'Chelsea',
    addressRegion: 'London',
    addressCountry: 'GB',
  },
  // Approximate area-level coordinate for Chelsea, SW London.
  geo: { latitude: 51.4875, longitude: -0.1687 },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chelsea+London',
  priceRange: '££',
  areaServed: ['Chelsea', 'Kensington', 'South West London', 'London'],
  areaServedDisplay: 'Chelsea, Kensington and across London, with online lessons worldwide',
  customers: ['Children', 'Adults', 'Schools', 'Companies'],
  pricing: {
    inPersonFrom: 45,
    onlineFrom: 38,
    clubSession: 30,
    clubBlockSession: 25,
    adultClubTicket: 5,
    currency: 'GBP',
    currencySymbol: '£',
  },
  sameAs: [] as string[],
} as const;
