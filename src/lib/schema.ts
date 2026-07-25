import { business } from '../data/business';
import { lessons } from '../data/lessons';
import { clubs } from '../data/clubs';
import { coaches, founder } from '../data/coaches';
import { posts } from '../data/posts';
import { testimonials } from '../data/testimonials';
import type { Lesson } from '../data/lessons';
import type { Club } from '../data/clubs';
import type { Coach } from '../data/coaches';
import type { Post } from '../data/posts';
import type { Faq } from '../data/faqs';

const SITE = business.url;

// Build date, used as a freshness (dateModified) signal on every page.
export const BUILD_DATE = new Date().toISOString().slice(0, 10);

const areaServed = business.areaServed.map((name) => ({
  '@type': 'AdministrativeArea',
  name,
}));

const coachId = (slug: string) => `${SITE}/#coach-${slug}`;

/** Chelsea Chess as an Organization. No street address is published, so none
 *  is claimed; venues live on the club pages. */
export function organizationSchema() {
  const node: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE}/#business`,
    name: business.name,
    description: business.descriptionShort,
    url: SITE,
    email: business.email,
    telephone: business.phoneHref,
    priceRange: business.priceRange,
    foundingDate: String(business.founded),
    founder: { '@id': coachId(founder.slug) },
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.address.addressLocality,
      addressRegion: business.address.addressRegion,
      addressCountry: business.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    hasMap: business.mapUrl,
    areaServed,
    knowsAbout: ['Chess', 'Chess coaching', 'Chess clubs', 'Junior chess', 'Online chess lessons'],
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'In person chess lessons',
        price: business.pricing.inPersonFrom,
        priceCurrency: business.pricing.currency,
      },
      {
        '@type': 'Offer',
        name: 'Online chess lessons',
        price: business.pricing.onlineFrom,
        priceCurrency: business.pricing.currency,
      },
    ],
    employee: coaches.map((c) => ({ '@id': coachId(c.slug) })),
  };
  if (business.sameAs.length) node.sameAs = [...business.sameAs];
  // Real testimonials only. No numeric rating is published, so a Review is
  // included without a fabricated reviewRating and no AggregateRating is added.
  if (testimonials.length) {
    node.review = testimonials.map((t) => ({
      '@type': 'Review',
      reviewBody: t.quote,
      author: { '@type': 'Person', name: t.author },
      itemReviewed: { '@id': `${SITE}/#business` },
    }));
  }
  return node;
}

/** A coach as a Person entity. The founder's node ships on every page; the
 *  full team ships on the team page. */
export function coachPersonSchema(coach: Coach) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': coachId(coach.slug),
    name: coach.name,
    jobTitle: coach.role,
    description: coach.bio,
    url: `${SITE}/team/${coach.slug}`,
    mainEntityOfPage: `${SITE}/team/${coach.slug}`,
    worksFor: { '@id': `${SITE}/#business` },
    knowsAbout: ['Chess', 'Chess coaching', 'Chess strategy'],
  };
}

/** A lesson type as a Service. Prices use AggregateOffer lowPrice for the
 *  published "from" rates; enquiry-priced services carry no offer. */
export function lessonServiceSchema(lesson: Lesson) {
  const node: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE}/lessons/${lesson.slug}/#service`,
    name: lesson.name,
    serviceType: 'Chess tuition',
    description: lesson.directAnswer,
    url: `${SITE}/lessons/${lesson.slug}`,
    provider: { '@id': `${SITE}/#business` },
    areaServed,
  };
  if (lesson.priceFrom) {
    node.offers = {
      '@type': 'AggregateOffer',
      lowPrice: lesson.priceFrom,
      priceCurrency: business.pricing.currency,
    };
  }
  return node;
}

/** A club as a Service with its venue and published prices. */
export function clubServiceSchema(club: Club) {
  const node: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE}/clubs/${club.slug}/#service`,
    name: club.name,
    serviceType: 'Chess club',
    description: club.directAnswer,
    url: `${SITE}/clubs/${club.slug}`,
    provider: { '@id': `${SITE}/#business` },
    areaServed,
  };
  if (club.priceLow) {
    node.offers = {
      '@type': 'AggregateOffer',
      lowPrice: club.priceLow,
      highPrice: club.priceHigh,
      priceCurrency: business.pricing.currency,
    };
  }
  return node;
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    name: business.name,
    url: SITE,
    publisher: { '@id': `${SITE}/#business` },
    inLanguage: 'en-GB',
  };
}

/** A WebPage node carrying a dateModified freshness signal, injected per page. */
export function webPageSchema(path: string, name: string, description: string) {
  const url = new URL(path, SITE).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': `${SITE}/#business` },
    author: { '@id': coachId(founder.slug) },
    publisher: { '@id': `${SITE}/#business` },
    inLanguage: 'en-GB',
    dateModified: BUILD_DATE,
  };
}

export function lessonsItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${business.name} lessons`,
    itemListElement: lessons.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: l.name,
      url: `${SITE}/lessons/${l.slug}`,
    })),
  };
}

export function clubsItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${business.name} clubs`,
    itemListElement: clubs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      url: `${SITE}/clubs/${c.slug}`,
    })),
  };
}

/** A blog post as BlogPosting, authored by the founder. */
export function blogPostingSchema(post: Post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE}/blog/${post.slug}/#post`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@id': coachId(founder.slug) },
    publisher: { '@id': `${SITE}/#business` },
    mainEntityOfPage: `${SITE}/blog/${post.slug}`,
  };
}

export function blogItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${business.name} news`,
    itemListElement: posts.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: `${SITE}/blog/${p.slug}`,
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}
