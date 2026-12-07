import {
  BookOpen,
  Github,
  Globe,
  Linkedin,
  Youtube,
  type LucideIcon,
} from "lucide-react";

interface SocialLink {
  platform: string;
  url: string;
  handle: string;
  icon: LucideIcon;
}
export const AUTHOR = {
  name: "Hari Krishna Anem",
  initials: "HK",
  education: "B.Tech (CSIT)",
  location: "Hyderabad, India",
  phone: "+91 9885699666",
  phoneUrl: "tel:+919885699666",
  email: "anemharikrishna@gmail.com",
  emailUrl: "mailto:anemharikrishna@gmail.com",
} as const;
export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/HariKrishna-9885699666",
    handle: "@HariKrishna-9885699666",
    icon: Github,
  },
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/anemharikrishna",
    handle: "in/anemharikrishna",
    icon: Linkedin,
  },
  {
    platform: "Portfolio",
    url: "https://harikrishna.is-a-good.dev",
    handle: "harikrishna.is-a-good.dev",
    icon: Globe,
  },
  {
    platform: "Blog (Hashnode)",
    url: "https://hashnode.com/@HariKrishna-9885699666",
    handle: "hashnode.com/@HariKrishna-9885699666",
    icon: BookOpen,
  },
  {
    platform: "YouTube",
    url: "https://www.youtube.com/@SyntaxInFocus",
    handle: "@SyntaxInFocus",
    icon: Youtube,
  },
];
