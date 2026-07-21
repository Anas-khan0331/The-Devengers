export type ProjectCategory = "web" | "ecommerce" | "seo" | "mern";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  thumbnail: string;
  shortDescription: string;
  liveUrl: string;
  githubUrl: string;
  stackIcon: "react" | "nextjs" | "shopify" | "wordpress" | "node" | "seo";
  overview: string;
  problem: string;
  features: string[];
  techStack: string[];
  gallery?: string[];
  results?: { label: string; value: string }[];
  year: string;
  client: string;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  web: "Web Dev",
  ecommerce: "E-commerce",
  seo: "SEO",
  mern: "MERN Stack",
};

export const projects: Project[] = [
  {
    slug: "nova-commerce",
    title: "Nova Commerce",
    category: "ecommerce",
    categoryLabel: "Shopify Storefront",
    thumbnail:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80",
    shortDescription:
      "A lightning-fast Shopify storefront for a sustainable fashion label.",
    liveUrl: "https://example.com/nova",
    githubUrl: "https://github.com/devengers/nova-commerce",
    stackIcon: "shopify",
    year: "2025",
    client: "Nova Apparel",
    overview:
      "Nova Commerce is a custom Shopify storefront built on Hydrogen with a fully bespoke design system. We focused on editorial storytelling, accessibility, and sub-second TTI across mobile networks.",
    problem:
      "The previous theme suffered from 8.4s LCP, a confusing checkout, and zero mobile storytelling. Conversion on mobile was stuck at 0.9%.",
    features: [
      "Headless Hydrogen storefront with Oxygen hosting",
      "Editorial product pages with parallax imagery",
      "One-click Apple Pay + Shop Pay express checkout",
      "AI-powered size recommender integrated via GraphQL",
      "Localized in 6 languages with automatic currency",
    ],
    techStack: ["Shopify", "Hydrogen", "React", "Tailwind CSS", "Oxygen"],
    gallery: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80",
    ],
    results: [
      { label: "LCP improvement", value: "8.4s → 1.1s" },
      { label: "Mobile conversion", value: "+312%" },
      { label: "Bounce rate", value: "-48%" },
    ],
  },
  {
    slug: "atlas-dashboard",
    title: "Atlas Analytics",
    category: "mern",
    categoryLabel: "MERN Stack",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    shortDescription:
      "Real-time analytics dashboard for SaaS ops teams handling 2M+ events/day.",
    liveUrl: "https://example.com/atlas",
    githubUrl: "https://github.com/devengers/atlas-dashboard",
    stackIcon: "node",
    year: "2025",
    client: "Atlas Ops",
    overview:
      "Atlas is an internal analytics platform that ingests product events, enriches them, and surfaces them in real time for ops and support teams — replacing three legacy tools.",
    problem:
      "Ops teams were juggling three dashboards, each 10–15 minutes stale. Incident response times averaged 47 minutes.",
    features: [
      "Live event stream via WebSockets + Kafka",
      "Drag-and-drop widget builder",
      "Role-based workspaces with audit logs",
      "Saved queries with SQL autocomplete",
      "Scheduled PDF reports emailed to stakeholders",
    ],
    techStack: ["MongoDB", "Express", "React", "Node.js", "Redis", "Kafka"],
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80",
    ],
    results: [
      { label: "MTTR reduction", value: "47m → 9m" },
      { label: "Daily active ops", value: "+180%" },
      { label: "Tools replaced", value: "3 → 1" },
    ],
  },
  {
    slug: "lumina-seo",
    title: "Lumina SEO Engine",
    category: "seo",
    categoryLabel: "SEO System",
    thumbnail:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1400&q=80",
    shortDescription:
      "Programmatic SEO engine that generated 12k landing pages in 6 weeks.",
    liveUrl: "https://example.com/lumina",
    githubUrl: "https://github.com/devengers/lumina-seo",
    stackIcon: "seo",
    year: "2024",
    client: "Lumina Travel",
    overview:
      "Lumina is a programmatic SEO platform built on Next.js that produces thousands of long-tail landing pages, each with unique copy, structured data, and internal linking.",
    problem:
      "Organic traffic plateaued at 80k sessions/mo while competitors grew 3x. The site had only 60 indexable pages.",
    features: [
      "Template-driven page generation from CSV seed data",
      "AI-assisted unique meta + H1 per page",
      "Automatic internal link graph",
      "Schema.org travel + FAQ markup",
      "Core Web Vitals dashboard + weekly audits",
    ],
    techStack: ["Next.js", "MDX", "PostgreSQL", "Vercel", "Ahrefs API"],
    gallery: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    ],
    results: [
      { label: "Indexed pages", value: "60 → 12,400" },
      { label: "Organic traffic", value: "+340% in 90 days" },
      { label: "Top-10 keywords", value: "+1,820" },
    ],
  },
  {
    slug: "helix-studio",
    title: "Helix Studio",
    category: "web",
    categoryLabel: "Marketing Site",
    thumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    shortDescription:
      "Award-winning marketing site for an indie design studio with WebGL hero.",
    liveUrl: "https://example.com/helix",
    githubUrl: "https://github.com/devengers/helix-studio",
    stackIcon: "nextjs",
    year: "2025",
    client: "Helix Studio",
    overview:
      "A bold, editorial marketing site with a WebGL hero, smooth page transitions, and a custom CMS built on Sanity. We shipped from Figma to prod in 5 weeks.",
    problem:
      "The studio's Squarespace site felt generic and couldn't reflect their craft. Lead quality was low and brand perception suffered in pitches.",
    features: [
      "WebGL fluid hero with mouse-reactive shaders",
      "Sanity CMS with live preview",
      "Framer Motion page transitions",
      "Case-study templates with auto-generated OG images",
      "i18n for EN / JA / DE",
    ],
    techStack: ["Next.js", "Three.js", "Sanity", "Tailwind CSS", "Vercel"],
    gallery: [
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1400&q=80",
    ],
    results: [
      { label: "Avg. session", value: "0:42 → 3:18" },
      { label: "Qualified leads", value: "+220%" },
      { label: "Awwwards SOTD", value: "Yes" },
    ],
  },
  {
    slug: "forge-cms",
    title: "Forge CMS",
    category: "mern",
    categoryLabel: "MERN Stack",
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
    shortDescription:
      "Headless CMS for a newsroom of 60 editors with real-time collaboration.",
    liveUrl: "https://example.com/forge",
    githubUrl: "https://github.com/devengers/forge-cms",
    stackIcon: "react",
    year: "2024",
    client: "Forge Media",
    overview:
      "A custom headless CMS with real-time co-editing, granular permissions, and a multi-tenant newsroom experience. Replaced a decade-old WordPress setup.",
    problem:
      "60+ editors were bottlenecked by a slow WP install with no real-time collaboration and a clunky editorial workflow.",
    features: [
      "Yjs-powered real-time co-editing",
      "Role + desk-based permissions",
      "AI fact-check sidebar with source links",
      "Scheduled publish with timezone awareness",
      "GraphQL API for web + mobile",
    ],
    techStack: ["MongoDB", "Express", "React", "Node.js", "Yjs", "GraphQL"],
    results: [
      { label: "Time-to-publish", value: "-62%" },
      { label: "Editor NPS", value: "+47" },
      { label: "Uptime", value: "99.99%" },
    ],
  },
  {
    slug: "bloom-wordpress",
    title: "Bloom Magazine",
    category: "web",
    categoryLabel: "WordPress",
    thumbnail:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=80",
    shortDescription:
      "Headless WordPress magazine with 3M monthly readers and blazing performance.",
    liveUrl: "https://example.com/bloom",
    githubUrl: "https://github.com/devengers/bloom-mag",
    stackIcon: "wordpress",
    year: "2024",
    client: "Bloom Media",
    overview:
      "A headless WordPress setup with a Next.js front-end, delivering magazine-grade reading performance at massive scale.",
    problem:
      "The monolithic WP theme was slow, ad-blocker prone, and impossible to iterate on without breaking production.",
    features: [
      "Headless WP with WPGraphQL",
      "ISR with 60s revalidation",
      "Lazy-loaded ad slots with fallbacks",
      "Reading progress + related article engine",
      "Newsletter signup with ConvertKit",
    ],
    techStack: ["WordPress", "Next.js", "WPGraphQL", "Tailwind CSS", "Vercel"],
    results: [
      { label: "LCP", value: "5.8s → 1.3s" },
      { label: "Ad revenue", value: "+74%" },
      { label: "Subscribers", value: "+210%" },
    ],
  },
];

export function getProjectsByCategory(
  category: ProjectCategory | "all"
): Project[] {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return undefined;
  return projects[(idx + 1) % projects.length];
}
