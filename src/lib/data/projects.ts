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

export type ProjectCategory =
  | "web"
  | "ecommerce"
  | "seo"
  | "mern"
  | "wordpress"
  | "shopify";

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
  /** Client testimonial for this project */
  testimonial?: {
    quote: string;
    name: string;
    role: string;
  };
}

export const categoryLabels: Record<ProjectCategory, string> = {
  web: "Web Dev",
  ecommerce: "E-commerce",
  seo: "SEO",
  mern: "MERN Stack",
  wordpress: "WordPress",
  shopify: "Shopify",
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
    testimonial: {
      quote:
        "The Devengers team turned our trade-in flow into something customers actually enjoy using. Quotes are instant, checkout is smooth, and support tickets dropped noticeably after launch.",
      name: "Founder",
      role: "Swapproo",
    },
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
    testimonial: {
      quote:
        "We needed a trade-in platform that felt as trustworthy as a bank and as fast as a marketplace. Devengers delivered both — the dashboard and tracking flow alone cut our support workload in half.",
      name: "Operations Lead",
      role: "MobileDirect",
    },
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
    testimonial: {
      quote:
        "Our new site finally looks as premium as the fit-outs we deliver. The animations, the project galleries, the sub-brand pages — every client who visits it comments on how polished it feels.",
      name: "Marketing Director",
      role: "One Fitout",
    },
  },
  {
    slug: "renovate-plus",
    title: "Renovate Plus",
    category: "web",
    categoryLabel: "Remodeling & Construction",
    thumbnail: "/projects/renovate-plus/renovate-plus-thumbnail.png",
    shortDescription:
      "A high-performance, conversion-optimized marketing website for a licensed remodeling and construction company in Austin, TX with multi-touchpoint lead generation.",
    liveUrl: "https://renovate-plus.vercel.app/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "nextjs",
    year: "2024",
    client: "Grace Remodeling & Construction",
    overview:
      "Renovate+ is a Next.js 14 marketing website built for Grace Remodeling & Construction, a licensed remodeling company based in Austin, TX founded in 2015 with 120+ completed projects and a 98% satisfaction rate. The site serves as a conversion engine — combining a cinematic video hero, interactive before/after slider, 9 service categories, 8 detailed portfolio case studies, animated stats, testimonials, and a multi-touchpoint lead generation system (chat widget, exit-intent popup, scroll banners, social proof toasts). The entire site is config-driven via a single clientConfig.js file, making it reusable for any contractor client. Built with Next.js App Router, Framer Motion animations, Radix UI primitives, Zod form validation, and comprehensive local SEO with JSON-LD structured data.",
    problem:
      "Home renovation contractors in competitive markets like Austin face low online trust from skeptical homeowners, generic templated websites with no real project showcases, poor mobile conversion experiences, no lead capture strategy beyond a simple contact form, weak SEO foundations lacking structured data, and no content management system — making sites stale and dependent on developers for updates.",
    features: [
      "Cinematic Home Page — full-screen video hero with trust bar (rating, project count, license status, years), before/after slider, services preview, process timeline, animated count-up stats, testimonials carousel, portfolio preview, and final CTA",
      "9 Service Pages — kitchen, bathroom, basement, additions, outdoor living, full home, new construction, custom builds, and garages/ADUs with toggle-able visibility via config",
      "Portfolio — 8 detailed project case studies with before/after images, materials, duration, budget ranges, and client testimonials",
      "About Page — company story, 6 team member bios with experience, and brand values",
      "Multi-Touchpoint Lead Funnel — floating chat widget, exit-intent popup with free cost guide, scroll-depth triggered banners, and social proof toast notifications",
      "Consultation Booking Form — multi-field form with project type, timeline, and budget selectors, validated with Zod schema",
      "Cost Guide Lead Magnet — dedicated landing page offering a free renovation cost guide PDF",
      "Mobile Conversion — sticky bottom call bar with tap-to-call, touch-optimized before/after slider, and responsive forms with minimal friction",
      "Config-Driven Architecture — single clientConfig.js file drives all content (services, team, reviews, projects, SEO metadata); toggle any service off and it disappears site-wide",
      "Local SEO Foundation — JSON-LD structured data (LocalBusiness, Service, Review schemas), dynamic sitemap, robots.txt, Open Graph metadata, and semantic HTML throughout",
      "31 Composable Components — 3 layout, 8 sections, 5 lead generation, 12 Radix UI primitives, plus 4 custom hooks (before/after, countUp, exitIntent, scrollDepth)",
    ],
    techStack: [
      "Next.js 14",
      "React 18",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI",
      "Zod",
      "Lucide React",
      "Sharp",
    ],
    gallery: [
      "/projects/renovate-plus/gallery-1.png",
      "/projects/renovate-plus/gallery-2.png",
      "/projects/renovate-plus/gallery-3.png",
      "/projects/renovate-plus/gallery-4.png",
      "/projects/renovate-plus/gallery-5.png",
      "/projects/renovate-plus/gallery-6.png",
    ],
    testimonial: {
      quote:
        "Leads started coming in within the first week of launch. The before/after slider and the cost guide popup alone have paid for the entire build several times over.",
      name: "Grace Morales",
      role: "Owner, Grace Remodeling & Construction",
    },
  },
  {
    slug: "fixer-aligners",
    title: "Fixer Aligners",
    category: "wordpress",
    categoryLabel: "Dentist Site",
    thumbnail: "/projects/fixer-aligners/fix-thumbnail.png",
    shortDescription:
      "A clean, trust-driven marketing site for a clear-aligner orthodontic brand.",
    liveUrl: "https://fixeraligners.com/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "wordpress",
    year: "2025",
    client: "Fixer Aligners",
    overview:
      "Fixer Aligners is a marketing website for a clear-aligner orthodontic brand backed by nearly 12 years of orthodontic knowledge. The site walks visitors through why clear aligners beat traditional braces, showcases treatable cases (overbite, underbite, crossbite, and more), explains the 3-step treatment process, and builds trust through an About page highlighting 25+ years of combined medical experience and an FAQ section addressing common patient questions.",
    problem:
      "Prospective patients considering clear aligners need clarity and reassurance before booking a consultation — they want to understand if aligners suit their specific case, how the treatment process works, and why they should trust the provider over traditional orthodontists or competitors.",
    features: [
      "Hero section explaining why Fixer Aligners are removable, comfortable, and predictable versus braces",
      "Treatable Cases grid — visual cards for Overbite, Underbite, Crossbite, and other conditions with Read More links",
      "3-Step Treatment Process — Consulting, Aligners, Results, each with supporting imagery and description",
      "About page — brand story, mission statement, and a 25 Years of Experience in Medical Services stat callout",
      "FAQ accordion — Have a Question? Find Your Answer Here, covering treatment process, duration, and cost",
      "Sticky navigation with working hours, email, phone, and social links in the top bar",
      "Prominent Request Info CTA and Contact Us buttons throughout the site",
    ],
    techStack: ["WordPress", "Elementor", "CSS", "JavaScript"],
    gallery: [
      "/projects/fixer-aligners/gallery-1.png",
      "/projects/fixer-aligners/gallery-2.png",
      "/projects/fixer-aligners/gallery-3.png",
      "/projects/fixer-aligners/gallery-4.png",
      "/projects/fixer-aligners/gallery-5.png",
    ],
    testimonial: {
      quote:
        "Patients tell us the website made choosing us easy — the treatable cases section and FAQ answer exactly the questions people ask in consultation. Booking requests are up since launch.",
      name: "Practice Manager",
      role: "Fixer Aligners",
    },
  },
  {
    slug: "epicurean",
    title: "Epicurean",
    category: "web",
    categoryLabel: "Fine Dining Restaurant",
    thumbnail: "/projects/epicurean/epic-thumbnail.png",
    shortDescription:
      "A premium, animated multi-page restaurant website with online ordering, reservations, event bookings, and gallery.",
    liveUrl: "https://epicurean-ruddy.vercel.app/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "nextjs",
    year: "2026",
    client: "Epicurean Restaurant Group",
    overview:
      "Epicurean is a React-based multi-page web application for a high-end fine dining restaurant that showcases its culinary offerings through an elegant, animated website with online ordering, table reservations, event bookings, gallery, and contact system — all backed by an Express email server. The site features a visual home page with hero, menu showcase, testimonials, and pricing tiers, a full searchable menu with 22 items and dietary tags, a complete reservation system, two-step checkout for online orders, private event inquiries, a filterable gallery with lightbox, and an about page with chef team profiles.",
    problem:
      "Fine dining restaurants need a premium digital presence that goes beyond a simple landing page. They need to showcase their menu, accept reservations, handle online orders with a cart, manage private event inquiries, display a visual gallery, and communicate with customers via email — all while maintaining an elegant, animated user experience that matches the quality of their brand.",
    features: [
      "Visual Home Page — full-screen hero, rating badge, animated CTAs, features grid, menu showcase with category filtering, experience stats, testimonials, pricing tiers, FAQ accordion, and CTA banner",
      "Full Menu Page — searchable, category-filtered grid with 22 items across 5 categories, dietary tags (vegetarian, vegan, gluten-free, spicy), signature dish badges, and add-to-cart",
      "Reservation System — booking form with guest count, date picker, 15 time slots, 5 seating preferences, 7 occasion options, and special requests with animated success state",
      "Online Ordering — two-step checkout (cart → checkout) with quantity controls, subtotal/tax/delivery fee calculations, delivery/pickup toggle, address form, payment method, and confirmation email",
      "Private Events — 4 event types, 3 pricing packages (Intimate Gathering, Grand Celebration, Exclusive Buyout), and inquiry form with event details and budget range",
      "Gallery — filterable image grid (5 categories: Dishes, Interior, Kitchen, Drinks) with Framer Motion layout animations and full-screen lightbox with prev/next navigation",
      "About Page — restaurant story, philosophy, stats (years, Michelin stars, guests served), 4 values grid, and 3 chef team profiles",
      "Contact Page — contact info cards, form with 6 subject categorizations, and embedded OpenStreetMap",
      "Email Backend — Express server with Nodemailer sending dual emails (customer confirmation + restaurant notification) for all 5 form types",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "TailwindCSS",
      "Framer Motion",
      "Express",
      "Nodemailer",
    ],
    gallery: [
      "/projects/epicurean/gallery-1.png",
      "/projects/epicurean/gallery-2.png",
      "/projects/epicurean/gallery-3.png",
      "/projects/epicurean/gallery-4.png",
      "/projects/epicurean/gallery-5.png",
      "/projects/epicurean/gallery-7.png",
      "/projects/epicurean/gallery-8.png",
      "/projects/epicurean/gallery-9.png",
    ],
    testimonial: {
      quote:
        "Online reservations and private event inquiries used to be a phone-tag nightmare. Now guests book, order, and inquire about events directly through the site, and it looks as elegant as our dining room.",
      name: "General Manager",
      role: "Epicurean Restaurant Group",
    },
  },
  {
    slug: "pack-point",
    title: "Pack Point",
    category: "shopify",
    categoryLabel: "Packaging E-commerce",
    thumbnail: "/projects/pack-point/packpoint-thumbnail.png",
    shortDescription:
      "A Shopify e-commerce store for a UK-based wholesale packaging supplier offering cardboard boxes, mailing bags, tapes, envelopes, and labels.",
    liveUrl: "https://packpoint.co.uk/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "shopify",
    year: "2025",
    client: "Pack Point (Rizz Traders Ltd)",
    overview:
      "Pack Point is a Shopify-based e-commerce store for a privately owned packaging supplier based in the UK, operating under Rizz Traders Ltd (Company No. 16492778). The store specializes in wholesale transit, industrial, and bespoke packaging — serving a wide range of industry sectors across the UK. Customers can browse and purchase cardboard boxes, mailing bags, tapes, envelopes, labels, void fill, and warehouse equipment, with free delivery above £50 and next-day delivery for £20. The site also supports custom orders including personalised packaging and high-volume orders.",
    problem:
      "UK businesses need a reliable, easy-to-use online packaging supplier that offers wholesale pricing, fast delivery, and a wide product range — from standard transit supplies to bespoke and industry-specific packaging — without the friction of traditional B2B ordering processes.",
    features: [
      "Hero section with value proposition and scrolling promotional banner (Free Delivery Above £50, Next Day Delivery for £20)",
      "Shop by Collection — category cards for Cardboard Boxes, Envelopes, Labels, and Mailing Bags with View All Collections link",
      "Full product catalog — All Collections, All Products, Void Fill, and Warehouse Equipment categories",
      "Custom Orders — personalised packaging and high-volume order support for bespoke requirements",
      "Shopping cart with item count indicator and secure checkout",
      "Trust badges — Secure Checkout, Fast Dispatch, and UK Wide Delivery",
      "Company info footer — store address, company name (Rizz Traders Ltd), company number, email, and phone",
      "Policy pages — Terms and Conditions, Return/Refund Policy, Shipping Policy, and Privacy Policy",
      "Email newsletter signup for marketing and product updates",
    ],
    techStack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    gallery: [
      "/projects/pack-point/gallery-3.png",
      "/projects/pack-point/gallery-2.png",
      "/projects/pack-point/gallery-4.png",
      "/projects/pack-point/gallery-5.png",
    ],
    testimonial: {
      quote:
        "Wholesale buyers need speed and trust, and the new store gives them both — clear collections, fast checkout, and delivery promises we can actually keep. Repeat orders have grown steadily since launch.",
      name: "Director",
      role: "Pack Point (Rizz Traders Ltd)",
    },
  },
  {
    slug: "mobile-direct",
    title: "Mobile Direct",
    category: "shopify",
    categoryLabel: "Refurbished Electronics Store",
    thumbnail: "/projects/mobile-direct/md-thumbnail.png",
    shortDescription:
      "A Shopify e-commerce store for buying and selling refurbished phones, tablets, smartwatches, and accessories with certified quality and trade-in support.",
    liveUrl: "https://mobiledirectonline.co.uk/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "shopify",
    year: "2024",
    client: "Mobile Direct (MF Traders Ltd)",
    overview:
      "Mobile Direct is a Shopify-based e-commerce store operated by MF Traders Ltd (Company No. 12080643) that specializes in selling brand new and refurbished mobile phones, tablets, iPads, smart watches, laptops, and accessories across the UK. With 1,100+ trade-ins and £200k+ paid out, the store offers a dual Buy Smart / Sell Fast model — customers can purchase certified refurbished devices or sell their own used devices. All refurbished phones are fully tested and certified by Phonecheck and Checkmend. The store features a comprehensive product catalog with 9 pages of listings, advanced filtering by price/collection/brand/connectivity/condition/storage/colour/RAM, featured collections for iPhones/Google Pixel/Samsung/iPads/Smart Watches/Laptops, a bargain corner clearance section, and a Sell Your Device trade-in flow.",
    problem:
      "Consumers need a trusted, transparent marketplace for buying refurbished electronics with clear condition grading, certified testing, and reliable warranties — while also having an easy way to sell their old devices for cash without the hassle of private listings or low trade-in offers from carriers.",
    features: [
      "Dual model homepage — Buy Smart / Sell Fast CTAs with 1,100+ trade-ins and £200k+ paid out social proof",
      "Featured Collections — visual category cards for iPhones, Google Pixel, Samsung, iPads, Smart Watches, Laptops, Amazon Fire TV Stick, Samsung Tabs, and Clearance Sale",
      "Full product catalog with 9 pages — refurbished and brand new devices with condition grades (Brand New, Premium, Excellent, Very Good, Fair), storage options, and colour variants",
      "Advanced filtering sidebar — filter by price range (£0-£2750), collection (14 categories), brand (8 brands), connectivity (Cellular/GPS/Wi-Fi), condition (7 grades), storage (16GB-2TB), colour (100+ options), and RAM",
      "Sell Your Device — dedicated trade-in flow for customers to sell used phones, tablets, and watches for cash",
      "Certified quality — Phonecheck and Checkmend certification badges ensuring all refurbished devices are fully tested",
      "Bargain Corner — clearance deals section with discounted refurbished devices",
      "Trust badges — Free Shipping (1-3 business days), Secure Payment, Returns & Refunds (30 days), and Customer Support",
      "Buy Now, Pay Later — Klarna, Afterpay, and Shopify Pay payment options alongside American Express, Visa, Mastercard, and PayPal",
      "Company info and policies — MF Traders Ltd details, warranty info, shipping/return policies, FAQs, blogs, wholesale, and eco-friendly initiatives",
      "Email newsletter signup for new arrivals, sales, and exclusive content",
    ],
    techStack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    gallery: [
      "/projects/mobile-direct/gallery-1.png",
      "/projects/mobile-direct/gallery-2.png",
      "/projects/mobile-direct/gallery-3.png",
      "/projects/mobile-direct/gallery-4.png",
      "/projects/mobile-direct/gallery-5.png",
      "/projects/mobile-direct/gallery-6.png",
      "/projects/mobile-direct/gallery-7.png",
    ],
    testimonial: {
      quote:
        "The dual Buy Smart / Sell Fast model was hard to explain until we saw it built — now customers immediately understand whether they're buying or trading in. Our trade-in volume has grown significantly since the relaunch.",
      name: "Store Manager",
      role: "Mobile Direct (MF Traders Ltd)",
    },
  },
  {
    slug: "future-migrate",
    title: "Future Migrate",
    category: "wordpress",
    categoryLabel: "Migration & Education Consultancy",
    thumbnail: "/projects/future-migrate/future-thumbnail.png",
    shortDescription:
      "A WordPress website for a global migration and education consultancy guiding clients across 11 European countries.",
    liveUrl: "https://futuremigrate.com/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "wordpress",
    year: "2026",
    client: "FutureMigrate",
    overview:
      "Future Migrate is a WordPress-based website for a global migration and education consultancy that guides students, professionals, and families in relocating to 11 European countries. Founded in 2016, the consultancy has served 5,000+ clients with a 90%+ visa success rate across study visas, jobseeker visas, visit visas, opportunity cards, Ausbildung, job offers, D-category visas, and Article 92 pathways. The site features a hero with key stats, a services grid covering 8 visa categories, destination pages for Finland/Sweden/Schengen, a why-choose-us section, a blog with migration guides, an FAQ accordion, an about page with company timeline (2016-2025) and core values, and a book consultation CTA throughout.",
    problem:
      "Individuals looking to migrate to Europe for study, work, or residency face a complex web of visa categories, country-specific requirements, and documentation. They need a trusted consultancy that provides clear information on pathways, transparent pricing, and end-to-end support — from first consultation to post-arrival — all presented through a professional, easy-to-navigate website.",
    features: [
      "Hero section with value proposition and key stats (5,000+ clients served, 11 countries, 90%+ visa success, expert consultation) plus dual CTAs (Book Consultation / View Destinations)",
      "Services grid — 8 visa pathway cards (Study Visa, Jobseeker Visa, Visit Visa, Opportunity Card, Ausbildung, Job Offers, D Category Visas, Article 92)",
      "Destinations section — country cards for Finland, Sweden, and Schengen with available visa types and View Services links",
      "Why FutureMigrate section — 4 differentiators (experts across all visa categories, personalised approach, 90%+ visa success rate, end-to-end support)",
      "Blog/Resources section — recent articles on choosing study abroad destinations, benefits of studying in Europe, and Schengen visit visa guides",
      "About page — company story, timeline (2016 founding → 2025 with 11 countries and 5,000+ clients), and 4 core values (client-first, transparency, inclusive access, quality)",
      "FAQ accordion — covering services, countries, eligibility for professionals/families, visa application process, working while studying, and document setup",
      "Book Consultation CTA — prominent throughout the site with footer links to partners, blog, referral program, webinars, and help center",
    ],
    techStack: ["WordPress", "Elementor", "CSS", "JavaScript"],
    gallery: [
      "/projects/future-migrate/gallery-1.png",
      "/projects/future-migrate/gallery-2.png",
      "/projects/future-migrate/gallery-3.png",
      "/projects/future-migrate/gallery-4.png",
    ],
    testimonial: {
      quote:
        "Explaining 8 visa pathways across 11 countries used to take a full consultation call. Now the site does the first pass for us, and consultation bookings have become far more qualified and ready to convert.",
      name: "Managing Director",
      role: "FutureMigrate",
    },
  },
  {
    slug: "taqi-zaidi",
    title: "Taqi Zaidi",
    category: "wordpress",
    categoryLabel: "CAD/CAM/CAE Portfolio",
    thumbnail: "/projects/taqi-zaidi/taqi-thumbnail.png",
    shortDescription:
      "A personal portfolio website for a CAD/CAM/CAE specialist showcasing services, selected work, client testimonials, and a contact system.",
    liveUrl: "https://taqizaidi.com/",
    githubUrl: "",
    showGithubUrl: false,
    stackIcon: "wordpress",
    year: "2026",
    client: "Taqi Zaidi",
    overview:
      "Taqi Zaidi is a personal portfolio website for a CAD/CAM/CAE specialist based in Pakistan with 7+ years of experience serving clients across 40+ countries. The site positions Taqi as a technical collaborator for founders, brands, and engineers — offering 10+ services including DFM consulting, CAD automation, R&D prototyping, patent drawings, reverse engineering, product rendering, CGI, 3D animation, and AR visualization. The site features a hero with key stats (10+ services, 100% on-time delivery, NDA confidentiality, 24h response time), a client testimonials section, a selected work portfolio with 6 detailed case studies, a services grid with 10 expandable service cards, a why-choose-me section, a 4-step process guide, and a contact form with service categorization.",
    problem:
      "CAD/CAM/CAE freelancers need a premium digital presence that communicates technical expertise, builds trust through social proof and case studies, and makes it easy for global clients to understand services, review past work, and initiate contact — all while standing out in a crowded freelance marketplace.",
    features: [
      "Hero section with value proposition, key stats (10+ services, 100% on-time, NDA, 24h response), and dual CTAs (Let's Talk / See My Services)",
      "Client Love section — testimonials carousel with 5-star Fiverr rating, 200+ happy clients, 100% delivery rate, and NDA availability",
      "Stats showcase — 200+ projects delivered, 5-star average rating, 40+ countries served, 100% on-time rate",
      "Selected Work portfolio — 6 detailed case studies (AR Try-Before-You-Buy, Legacy Reverse Engineering, Amazon Rendering Pipeline, Surgical Patent Suite, Smart Speaker CGI, Gearbox Redesign) with tags, duration, and View Project links",
      "Services grid — 10 expandable service cards covering DFM consulting, CAD automation, R&D prototyping, patent drawings, mechanical design, scan-to-CAD, SKU rendering, CGI lifestyle renders, 3D animation, and AR visualization",
      "Why Choose Taqi section — 6 differentiators (engineering expertise, deadline commitment, proactive communication, NDA confidentiality, fixed pricing, proven track record)",
      "4-Step Process — Let's Talk, Clear Quote, Build & Review, Deliver & Support with milestone-based workflow",
      "Contact section — form with name, email, service dropdown, project description, plus direct call/WhatsApp and email contact info",
    ],
    techStack: ["WordPress", "Elementor", "CSS", "JavaScript"],
    gallery: [
      "/projects/taqi-zaidi/gallery-1.png",
      "/projects/taqi-zaidi/gallery-2.png",
      "/projects/taqi-zaidi/gallery-3.png",
    ],
    testimonial: {
      quote:
        "As a freelancer competing globally, credibility is everything. This portfolio makes my case studies and stats do the selling before a client even messages me — inquiries are more serious and better qualified now.",
      name: "Taqi Zaidi",
      role: "CAD/CAM/CAE Specialist",
    },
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
