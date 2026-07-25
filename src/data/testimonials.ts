export interface Testimonial {
  quote: string;
  author: string;
}

// The one testimonial published on the live site, verbatim. More can be added
// when the owner supplies them.
export const testimonials: Testimonial[] = [
  {
    quote:
      'Lorenzo was truly a wonderful teacher - patient, kind, and never in a hurry to end the lesson. My daughter is still a bit young to take chess seriously. However, I would definitely recommend Lorenzo as a teacher.',
    author: 'Parent of a student',
  },
];
