// Only add testimonials that the client has written and approved for
// publication. The Testimonials section stays hidden while this is empty.
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  projectSlug?: string;
};

export const testimonials: Testimonial[] = [];
