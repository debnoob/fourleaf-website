export const SITE = {
  name: "FourLeaf Web Solutions",
  tagline: "Your digital growth partner",
  email: "info@fourleafwebsolutions.com",
  whatsappNumber: "917575067599",
  phoneDisplay: "+91 75750 67599",
  city: "Ahmedabad, Gujarat",
  founded: "April 2024",
  url: "https://www.fourleafwebsolutions.com",
};

export const WA_LINK = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  "Hi FourLeaf, I'd like to talk about growing my business.",
)}`;

/** Leaf index the 3D clover highlights, or "all". */
export type Leaf = number | "all";

export const NAV = [
  { key: "home", label: "Home", href: "/" },
  { key: "services", label: "Services", href: "/services" },
  { key: "work", label: "Work", href: "/portfolio" },
  { key: "about", label: "About", href: "/about" },
  { key: "blog", label: "Insights", href: "/blog" },
] as const;

export const MENU: { key: string; label: string; href: string; leaf: Leaf }[] = [
  { key: "home", label: "Home", href: "/", leaf: "all" },
  { key: "services", label: "Services", href: "/services", leaf: 0 },
  { key: "work", label: "Work", href: "/portfolio", leaf: 1 },
  { key: "about", label: "About", href: "/about", leaf: 2 },
  { key: "blog", label: "Insights", href: "/blog", leaf: 3 },
  { key: "contact", label: "Contact", href: "/contact", leaf: "all" },
];

export type Service = {
  key: string;
  href: string;
  leaf: Leaf;
  viz: number;
  n: string;
  name: string;
  short: string;
  pinTitle: string;
  pinBody: string;
  tags: string[];
};

export const SERVICES: Service[] = [
  {
    key: "performance",
    href: "/performance-marketing",
    leaf: 0,
    viz: 2,
    n: "01",
    name: "Performance Marketing",
    short: "Performance",
    pinTitle: "Performance & *lead generation*",
    pinBody:
      "Meta and Google campaigns built around enquiries, not clicks. Tested every week, reported honestly.",
    tags: ["Meta Ads", "Google Ads", "Targeting", "Creatives"],
  },
  {
    key: "local",
    href: "/local-seo",
    leaf: 1,
    viz: 1,
    n: "02",
    name: "Local SEO & GBP",
    short: "Local SEO",
    pinTitle: "Local SEO & *Google Business*",
    pinBody:
      'Own the map pack in your city. Profiles, reviews and local search that turn "near me" into calls and walk-ins.',
    tags: ["Business profile", "Reviews", "Maps ranking", "On-page SEO"],
  },
  {
    key: "social",
    href: "/social-media",
    leaf: 2,
    viz: 5,
    n: "03",
    name: "Social Media & Content Creation",
    short: "Social",
    pinTitle: "Social media & *content creation*",
    pinBody:
      "Your Instagram run end to end: planned a month ahead, shot on site, edited in-house and posted on time.",
    tags: ["Instagram", "Reels", "Content shoots", "Calendars"],
  },
  {
    key: "influencer",
    href: "/influencer-marketing",
    leaf: 2,
    viz: 6,
    n: "04",
    name: "Influencers & Events",
    short: "Influencers",
    pinTitle: "Influencers & *events*",
    pinBody:
      "The right creators and the right moment, so your launch or event gets talked about before and after the day.",
    tags: ["Creator outreach", "Collaborations", "Event promotion", "Launches"],
  },
  {
    key: "web",
    href: "/web-development",
    leaf: 3,
    viz: 3,
    n: "05",
    name: "Web Development",
    short: "Web",
    pinTitle: "Websites built to *perform*",
    pinBody:
      "Fast, beautiful sites designed to rank and to convert, like the one you're looking at right now.",
    tags: ["Design", "Development", "Landing pages", "Care"],
  },
  {
    key: "branding",
    href: "/branding",
    leaf: "all",
    viz: 7,
    n: "06",
    name: "Digital Branding",
    short: "Branding",
    pinTitle: "Digital *branding*",
    pinBody:
      "The stem that ties every leaf together: one look and one voice across every channel, and an account manager who knows your business.",
    tags: ["Brand kit", "Brand voice", "Visual content", "Account manager"],
  },
];
