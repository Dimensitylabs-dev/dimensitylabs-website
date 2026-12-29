export interface CareerPosition {
  id: string;
  title: string;
  number: string;
  badge: string;
  department: string;
  location: string;
  type: string;
  aboutRole: string;
  responsibilities: string[];
  requirements: string;
  goodToHave: string[];
  whatYoullLearn: string[];
}

export interface CulturePrinciple {
  title: string;
  description: string;
  tagline?: string;
}

/* No open roles right now. Add positions here and the Careers page shows them (and the application form) again. */
export const careerPositions: CareerPosition[] = [];

export const culturePrinciples: CulturePrinciple[] = [
  {
    title: "Learn by Building",
    description: "Gain experience by working on real projects.",
  },
  {
    title: "Take Ownership",
    description: "Your ideas and contributions matter.",
  },
  {
    title: "Experiment & Innovate",
    description: "Explore technologies and new approaches.",
  },
  {
    title: "Grow Together",
    description: "Learn from teammates and help others improve.",
  },
];
