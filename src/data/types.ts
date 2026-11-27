export interface Work {
  slug: string;
  title: string;
  year: string;
  description: string;
  platform: string;
  stack: string[];
  website?: string | { label: string; url: string }[];
  images: string[];
  video?: string;
  category: "freelance" | "learning";
  featured: boolean;
  hidden?: boolean;
}
