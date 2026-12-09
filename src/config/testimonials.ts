export type Testimonial = {
  name: string;
  service: string;
  feedback: string;
  rankProgression?: string;
  screenshot?: string;
  rating?: number;
};

export const testimonials: Testimonial[] = [];
