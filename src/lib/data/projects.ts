/**
 * ============================================================
 *  PROJECTS DATA — Edit this file to add/update your projects
 * ============================================================
 *
 *  HOW TO ADD A PROJECT:
 *  1. Put your images in:  public/projects/<slug>/
 *     - thumbnail.jpg  (required, 1400x875 recommended)
 *     - gallery-1.jpg, gallery-2.jpg, etc. (optional)
 *
 *  2. Copy a project object below and change the fields.
 *     - slug:          URL-friendly unique ID (e.g. "my-awesome-project")
 *     - thumbnail:     Path to main image: "/projects/<slug>/thumbnail.jpg"
 *     - gallery:       Array of additional screenshot paths
 *     - liveUrl:       Your live project URL
 *     - githubUrl:     Your GitHub repo URL
 *
 *  Image paths are relative to the /public folder.
 *  Example: "/projects/nova-commerce/thumbnail.jpg"
 *           → served from: public/projects/nova-commerce/thumbnail.jpg
 * ============================================================
 */

export type ProjectCategory = "web" | "ecommerce" | "seo" | "mern";

export interface Project {
  /** URL-friendly unique ID, e.g. "nova-commerce" */
  slug: string;
  /** Display name, e.g. "Nova Commerce" */
  title: string;
  /** Category for filtering */
  category: ProjectCategory;
  /** Short label shown on the card badge */
  categoryLabel: string;
  /** Main image path — put the file in public/projects/<slug>/thumbnail.jpg */
  thumbnail: string;
  /** One-line description for the project card */
  shortDescription: string;
  /** Live project URL */
  liveUrl: string;
  /** GitHub repo URL */
  githubUrl: string;
  /** Icon type for the stack badge */
  stackIcon: "react" | "nextjs" | "shopify" | "wordpress" | "node" | "seo";
  /** Year of the project */
  year: string;
  /** Client or company name */
  client: string;
  /** Longer description for the project detail page */
  overview: string;
  /** What problem did this project solve? */
  problem: string;
  /** Key features list */
  features: string[];
  /** Tech stack tags shown as badges */
  techStack: string[];
  /** Additional screenshots — put files in public/projects/<slug>/ */
  gallery?: string[];
  /** Metrics / results to display */
  results?: { label: string; value: string }[];
  /** Whether to show the GitHub URL */
  showGithubUrl?: boolean;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  web: "Web Dev",
  ecommerce: "E-commerce",
  seo: "SEO",
  mern: "MERN Stack",
};

export const projects: Project[] = [
  {
    slug: "swapproo",
    title: "Swapproo",
    category: "ecommerce",
    categoryLabel: "Reverse Marketplace",
    thumbnail: "/projects/swapproo/swap-thumbnail.png",
    shortDescription:
      "A reverse marketplace for trading in used devices for instant cash offers.",
    liveUrl: "https://swapproo-clientside.vercel.app/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "nextjs",
    year: "2026",
    client: "Swapproo",
    overview:
      "Swapproo is a client-side web application for a reverse marketplace where customers trade in used electronic devices (phones, tablets, consoles, smartwatches) for cash, and recyclers/buyers place bids. It provides a streamlined, end-to-end trade-in flow — from instant device quotes to checkout, shipping, and payout tracking.",
    problem:
      "Consumers have old/unused devices sitting in drawers with no easy, transparent, or trustworthy way to sell them. Traditional options (eBay, Craigslist, pawn shops) involve uncertain pricing with haggling and lowball offers, high friction from listing and shipping logistics, lack of trust with scams and no payment guarantees, and zero visibility once a device is shipped.",
    features: [
      "Instant Offers — real-time price quotes based on device category, model, storage, network, and condition with no haggling",
      "Device Grading System — visual, tab-based condition selector (Like New, Good, etc.) with clear criteria and reference images",
      "Seamless Checkout — single-page checkout with personal info, shipping address, prepaid postage selection, and payment method (Bank Transfer or PayPal)",
      "Trade-in Tracking — full timeline UI (Processing → Shipped → Delivered → Inspection → Approved → Paid)",
      "Help Center — integrated articles, FAQs, and support to build trust and reduce tickets",
      "Reviews & Blog — social proof via customer reviews and SEO/content marketing",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "GSAP",
      "React Hook Form",
      "Zod",
      "MongoDB",
    ],
    gallery: [
      "/projects/swapproo/gallery-1.png",
      "/projects/swapproo/gallery-2.png",
      "/projects/swapproo/gallery-3.png",
    ],
  },
  {
    slug: "sell-back",
    title: "SellBack (MobileDirect)",
    category: "ecommerce",
    categoryLabel: "Device Trade-in Platform",
    thumbnail: "/projects/sell-back/sell-back-thumbnail.png",
    shortDescription:
      "A full-stack device trade-in platform for selling used electronics with instant quotes, checkout, and tracking.",
    liveUrl: "https://sell.mobiledirectonline.co.uk/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "nextjs",
    year: "2026",
    client: "MobileDirect",
    overview:
      "SellBack (branded as MobileDirect) is a Next.js web application for a device trade-in platform where customers sell used electronic devices — phones, tablets, consoles, smartwatches — for cash. It provides a complete end-to-end flow from instant quotes through checkout, shipping, and payment tracking, with a user dashboard for managing trade-ins and identity verification.",
    problem:
      "Consumers have old/unused devices with no easy, transparent, or trustworthy way to sell them. Traditional options involve uncertain pricing, high friction from listing and negotiating, lack of trust with no payment guarantees, and zero visibility after shipping.",
    features: [
      "Instant Offers — real-time price quotes via API-driven variant selection (category, model, storage, network, condition)",
      "Device Grading System — visual condition guide with dedicated pages per device type for accurate self-grading",
      "Seamless Checkout — session-based checkout with contact info, payment method (Bank Transfer or PayPal), shipping (Royal Mail or DPD), and postcode lookup",
      "Trade-in Tracking — 4 flow types (Normal, Return, Canceled/Expired, Recycle) with 12 distinct statuses and a dynamic timeline UI",
      "User Dashboard — authenticated users manage profile, trade-in history, identity verification, and bank details",
      "Help Center — integrated articles, categories, and search connected to an external help center API",
      "Bulk Selling — dedicated bulk trade-in page for selling multiple devices with custom quotes",
      "Eco-Friendly Initiative — page highlighting environmental impact of device recycling",
    ],
    techStack: [
      "Next.js",
      "React",
      "Redux Toolkit",
      "RTK Query",
      "SCSS/Sass",
      "GSAP",
      "Three.js",
      "React Hook Form",
      "Docker",
    ],
    gallery: [
      "/projects/sell-back/gallery-1.png",
      "/projects/sell-back/gallery-2.png",
      "/projects/sell-back/gallery-3.png",
    ],
  },
  {
    slug: "1fitout",
    title: "OneFitout",
    category: "web",
    categoryLabel: "Interior Fit-Out Company",
    thumbnail: "/projects/1fitout/fitout-thumbnail.png",
    shortDescription:
      "A premium, animated marketing website for a Dubai-based interior fit-out company showcasing residential, commercial, and kitchen design services.",
    liveUrl: "https://1fitout.com/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "react",
    year: "2024",
    client: "One Fitout",
    overview:
      "OneFitout is a React-based web application for a Dubai-based interior fit-out company that showcases their residential, commercial, kitchen, and design services through a rich, animated portfolio website with project galleries, blog content, and lead generation via contact forms. The site features a video banner home page, filterable project portfolio, sub-brand pages (Design by 1, 1Kitchen), and a GSAP-animated contact modal.",
    problem:
      "Interior fit-out companies in Dubai need a premium digital presence to showcase their portfolio, communicate their design philosophy, and generate qualified leads. Traditional approaches lack the visual richness, smooth animations, and integrated content needed to convey craftsmanship and build trust with high-end clients.",
    features: [
      "Visual Home Page — video banner, featured kitchen designs, services slider, philosophy section, and get-in-touch CTA",
      "Project Portfolio — filterable grid with tabs by renovator (One Fitout, Design by 1, 1Kitchen), area/community filters, pagination, and detailed project pages with image galleries",
      "Residential & Commercial Services — dedicated pages with banners, featured services sliders, renovation showcases, and services breakdowns",
      "1Kitchen Showcase — dedicated kitchen page with banner, residence showcase, what-we-offer slider, why-us section, and kitchen styles",
      "Design By 1 Sub-Brand — own banner, residence showcase, featured services, design slider, and styles",
      "Blog/Journal — blog listing with grid layout and article detail pages with banner, gallery, video, and related articles",
      "GSAP-Animated Contact Modal — portal-based modal with email, WhatsApp, Google Maps directions, and service category selection",
      "Sliding Brand Panel — vertical sidebar that slides open to reveal sub-brand links with GSAP animations",
    ],
    techStack: [
      "React",
      "Vite",
      "React Router",
      "Bootstrap",
      "GSAP",
      "Framer Motion",
      "Swiper",
      "React Slick",
    ],
    gallery: [
      "/projects/1fitout/gallery-1.png",
      "/projects/1fitout/gallery-2.png",
      "/projects/1fitout/gallery-3.png",
      "/projects/1fitout/gallery-5.png",
      "/projects/1fitout/gallery-6.png",
      "/projects/1fitout/gallery-7.png",
      "/projects/1fitout/gallery-8.png",
      "/projects/1fitout/gallery-9.png",
      "/projects/1fitout/gallery-10.png",
    ],
  },
  {
    slug: "helix-studio",
    title: "Helix Studio",
    category: "web",
    categoryLabel: "Marketing Site",
    thumbnail: "/projects/helix-studio/thumbnail.jpg",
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
      "/projects/helix-studio/gallery-1.jpg",
      "/projects/helix-studio/gallery-2.jpg",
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
    thumbnail: "/projects/forge-cms/thumbnail.jpg",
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
    thumbnail: "/projects/bloom-wordpress/thumbnail.jpg",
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

// ---------- Helper functions (no need to edit these) ----------

export function getProjectsByCategory(
  category: ProjectCategory | "all",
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
