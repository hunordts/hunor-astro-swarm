export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  bullets: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const site = {
  name: "Swarm Digital",
  tagline: "SEO, web, and AI services.",
  description:
    "A static-first Astro foundation for an agency marketing site, with one content adapter to connect a CMS later.",
  url: "https://example.com",
  email: "hello@example.com",
  cta: {
    label: "Book a consultation",
    href: "/contact"
  },
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Architecture", href: "/#architecture" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" }
  ] satisfies NavItem[],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" }
  ]
};

export const services: Service[] = [
  {
    slug: "seo",
    title: "SEO",
    eyebrow: "Search",
    description:
      "Technical fixes, content, and local visibility work that helps the right people find you.",
    bullets: [
      "Technical SEO and site health",
      "Local / map-pack visibility",
      "Content built around real intent"
    ]
  },
  {
    slug: "web-development",
    title: "Web Development",
    eyebrow: "Web",
    description:
      "Fast, maintainable marketing sites and landing pages built to convert and easy to extend.",
    bullets: [
      "Modern, accessible frontends",
      "CMS-ready content structure",
      "Performance and maintainability"
    ]
  },
  {
    slug: "ai-services",
    title: "AI Services",
    eyebrow: "AI",
    description:
      "Practical AI integrations and automation that fit into real business workflows.",
    bullets: [
      "AI integrations and agents",
      "Workflow automation",
      "Production-minded delivery"
    ]
  }
];

export const proofPoints = [
  { value: "3.1B", label: "search impressions earned" },
  { value: "43M", label: "clicks driven" },
  { value: "4.5M", label: "keywords ranked" },
  { value: "Since 2019", label: "NYC + Tampa" }
];

export const workExamples = [
  {
    name: "Client / Project A",
    summary: "Replace with a real case study pulled from your CMS.",
    href: "#"
  },
  {
    name: "Client / Project B",
    summary: "Keep this static for now or fetch from a headless source.",
    href: "#"
  },
  {
    name: "Client / Project C",
    summary: "A simple card grid is enough for the backbone template.",
    href: "#"
  }
];

export const faqs: FaqItem[] = [
  {
    question: "How long does SEO take to work?",
    answer:
      "Usually a few months before meaningful movement, depending on competition and site health. Use this block for real answers from the CMS later."
  },
  {
    question: "Can you work with an existing site?",
    answer:
      "Yes. This template is intentionally small so it can be dropped into an existing codebase or used as a clean starting point."
  },
  {
    question: "Is this template headless?",
    answer:
      "It's headless-ready. Content lives in `src/data` now, and the `src/lib/content` adapter is the single place to swap in a CMS or API."
  }
];
