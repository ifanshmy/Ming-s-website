import type { PhotoName } from "./photos";

/**
 * ALL copy, links and project data for the site lives here (plus one MDX file
 * per case study in ./work and per journal post in ./journal).
 * Edit this file to update the website - components never hard-code copy.
 *
 * Photos stay in the same section they had on the original Wix site:
 *   Home        hero (ming-kebaya), Our Projects slideshow, Hey I'm Ming Hui
 *               (ming-thumbs-up), Course Projects, My Thoughts, Through My Eyes
 *   Highlights  ming-tea-hills + the 12 event photos
 *   Projects    Things Sentral / SnapWatt page (ts-*, posters, enclosures, team)
 *   Blog        the Doha photos
 */
export const site = {
  name: "Wong Ming Hui",
  firstName: "Ming Hui",
  brand: "Moment Made Mine",
  role: "Mechanical & Manufacturing Engineering student",
  school: "Universiti Kebangsaan Malaysia (UKM)",
  year: "Year 4",
  positioning: "I turn circuits, CAD and cloud data into products people actually want on their desk.",
  quote: "Where my feet wander, my words follow.",
  url: "https://mings-website.netlify.app", // TODO: replace with the real Netlify URL or custom domain (no trailing slash)
  email: "mhinstra11@gmail.com",
  phone: "+60 18-908 1751",
  location: "Malaysia",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/mh_ins18" },
    { label: "Facebook", href: "https://www.facebook.com/share/18tKWXrsrm/" },
    { label: "WhatsApp", href: "https://wa.me/60189081751" },
  ],
  nav: [
    { label: "Projects", href: "/work/snapwatt/" },
    { label: "Highlights", href: "/highlights/" },
    { label: "Lens", href: "/#lens" },
    { label: "Journal", href: "/#journal" },
    { label: "Contact", href: "/#contact" },
  ],
  // OG images and icons cannot read CSS variables: mirror the Tier 1 raw tokens here.
  og: { ground: "#fcfaff", ink: "#2b2342", accent: "#a3366a", soft: "#f7c6d6", lilac: "#ede6fb", blush: "#fce4ec" },
};

/* ---------- Home ---------- */

export const hero = {
  label: `${site.year} at UKM`,
  intro: `${site.year} Mechanical & Manufacturing Engineering student at UKM. ${site.positioning}`,
  photo: "ming-kebaya" as PhotoName,
  proof: [
    { value: "1st", label: "MIKEF 2025" },
    { value: "2nd", label: "6th Sustainability Challenge" },
    { value: "ASEAN", label: "Finalist, Sunway University" },
  ],
};

/** Wix "Our Projects" slideshow + the "I am currently serving..." text. */
export const current = {
  label: "Our projects",
  title: "What I'm building now",
  paragraphs: [
    "I'm an Assistant Researcher on the Things Sentral Project under Assoc. Prof. Dr. Mohamad Hanif bin Md Saad. Our team built an IoT smart plug connected to the Things Sentral cloud. I worked on circuit design, embedded programming, relay control and real-time cloud monitoring.",
    "Beyond the product, I'm an IoT trainer and technical speaker. I run hands-on workshops where students wire sensors with Arduino (C/C++) and watch their own data appear on a live cloud dashboard.",
  ],
  cta: { label: "Explore the project", href: "/work/snapwatt/" },
  slides: [
    { photo: "snapwatt-hero", caption: "Syok Circuit energy meter plugs" },
    { photo: "snapwatt-duo-reflection", caption: "Pink and grey SnapWatt prototypes" },
    { photo: "snapwatt-pink", caption: "The pink plug up close" },
    { photo: "enclosure-motion", caption: "Motion sensor enclosure" },
    { photo: "enclosure-ultrasonic-front", caption: "Ultrasonic sensor enclosure" },
    { photo: "enclosure-temperature-side", caption: "Temperature sensor enclosure" },
  ] as { photo: PhotoName; caption: string }[],
};

export const about = {
  label: "About me",
  title: "Hey, I'm Ming Hui",
  lead: "A travel soul with a backpack and a curious mind.",
  paragraphs: [
    `I'm a ${site.year} Mechanical and Manufacturing Engineering student at The National University of Malaysia (UKM). Engineering is what I study, but learning goes beyond the classroom for me.`,
    "I join competitions and mobility programmes and put myself in situations that stretch my abilities. Not always to win, but to grow, reflect and come back better.",
    "I also love meeting people from different backgrounds. Conversations, collaborations and shared experiences have shaped me just as much as technical knowledge has.",
  ],
  signoff: "Still learning. Still improving. Still becoming.",
  photo: "ming-thumbs-up" as PhotoName,
  stats: [
    { value: "4", label: "engineering projects" },
    { value: "3", label: "podiums and finals" },
    { value: "6", label: "countries in my camera roll" }, // TODO: confirm count (UK, Italy, Qatar, China, Indonesia, Singapore)
  ],
  cta: { label: "See my highlights", href: "/highlights/" },
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  year: string;
  role: string;
  summary: string;
  cover: PhotoName;
  /** "contain" = drawing on a white background, shown whole on a white card. Default fills the frame. */
  coverFit?: "contain";
  /** Pastel used for this project's card and page accents. */
  tint: "sky" | "mint" | "butter" | "lilac" | "blush";
  tags: string[];
  updated: string; // ISO date
  metrics: { label: string; value: string }[];
};

/** projects[0] is the Projects page (Things Sentral); the rest are the Wix "Course Project" cards. */
export const projects: Project[] = [
  {
    slug: "snapwatt",
    title: "SnapWatt Smart Plug",
    kicker: "Things Sentral, Team Syok Circuit",
    year: "2025",
    role: "Embedded programming and cloud integration",
    summary:
      "A modular smart plug that shows what every appliance really costs, live on the Things Sentral cloud. Designed, wired, coded and 3D-printed by three mechanical engineering students.",
    cover: "ts-banner",
    tint: "sky",
    tags: ["IoT", "ESP32", "Cloud dashboard", "3D printing"],
    updated: "2025-10-10",
    metrics: [
      { label: "6th Sustainability Challenge", value: "2nd" },
      { label: "Snap-on modules", value: "4" },
      { label: "Target price per set", value: "RM150" },
    ],
  },
  {
    slug: "parcel-sorting-robot",
    title: "Autonomous Parcel Sorting Robot",
    kicker: "Integrated Design Project, Year 3",
    year: "2026",
    role: "Group capstone",
    summary:
      "A year-long capstone taking a sorting robot from 3D model to working prototype. It uses NFC and cloud services to identify, price and sort parcels without human error.",
    cover: "parcel-robot",
    tint: "sky",
    tags: ["NFC", "Sensor fusion", "FEA", "CAD"],
    updated: "2026-11-01",
    metrics: [
      { label: "Capstone length", value: "1 yr" },
      { label: "Status", value: "Building" }, // TODO: update now that Year 3 is finished
    ],
  },
  {
    slug: "pipe-climbing-robot",
    title: "Pipe Climbing Inspection Robot",
    kicker: "Integrated Project, Year 2",
    year: "2024",
    role: "Group concept design",
    summary:
      "A climbing robot concept for high-risk pipeline maintenance. We iterated the mechanical grips in 3D CAD and checked them with FEA under vertical loads.",
    cover: "pipe-robot",
    coverFit: "contain",
    tint: "mint",
    tags: ["CAD", "FEA", "Mechanisms"],
    updated: "2025-01-15",
    metrics: [{ label: "Design stage", value: "Concept" }], // TODO: real figure (e.g. pipe diameter range, payload)
  },
  {
    slug: "helical-gearbox",
    title: "Double Helical Elevator Gearbox",
    kicker: "MIKEF Competition 2025",
    year: "2025",
    role: "Group design, 1st place",
    summary:
      "A lightweight double helical gear-shaft system that lifts 50 kg over 20 m in 60 seconds, validated with static and dynamic FEA. It won first place at the faculty's MIKEF 2025.",
    cover: "gearbox-housing",
    coverFit: "contain",
    tint: "butter",
    tags: ["Gear design", "FEA", "Housing design"],
    updated: "2025-06-01",
    metrics: [
      { label: "MIKEF 2025", value: "1st" },
      { label: "Payload", value: "50 kg" },
      { label: "Lift height", value: "20 m" },
      { label: "Lift time", value: "60 s" },
    ],
  },
];

export const work = {
  label: "Course projects",
  title: "Things I've built in class",
  intro: "Group projects from my degree. Each one opens into the problem, the design and the results.",
};

/* ---------- Highlights page (Wix "My Highlights") ---------- */

export const highlights = {
  label: "My highlights",
  title: "Welcome to my sharing space",
  intro:
    "Competitions, programmes and stages from my degree so far. Some I won, all of them taught me something. This space is a reflection of that journey: the lessons that shaped me along the way.",
  photo: "ming-tea-hills" as PhotoName,
  stripTitle: "Rooms I've been brave in",
  // Same order as the Wix page
  items: [
    { photo: "hl-sustainability", title: "2nd Prize", meta: "6th Sustainability Challenge, UKM" },
    { photo: "hl-asean-finals", title: "ASEAN Finals", meta: "Team SnapWatt at Sunway University" },
    { photo: "hl-thingssentral-trip", title: "On the road", meta: "Taking Things Sentral to new places" }, // TODO: name the event
    { photo: "hl-asean-group", title: "ASEAN Finals", meta: "With finalists from across the region" },
    { photo: "hl-semicon", title: "SEMICON SEA 2025", meta: "Southeast Asia's semiconductor expo" },
    { photo: "hl-warisan", title: "WaRISAN", meta: "Event night with the team" }, // TODO: describe the event
    { photo: "hl-techzoomers", title: "Tech Zoomers", meta: "Students bootcamp" },
    { photo: "hl-nus120", title: "#NUS120", meta: "Programme at NUS, Singapore" }, // TODO: confirm programme name
    { photo: "hl-exhibit", title: "Syok Circuit series", meta: "Showcasing our smart plugs to judges" },
    { photo: "hl-robot-competition", title: "National robot competition", meta: "Faculty team at UTHM" }, // TODO: confirm event name
    { photo: "hl-robot-team", title: "Competition day", meta: "Team robot, team vests" },
    { photo: "hl-mikef", title: "1st Place", meta: "MIKEF 2025, Faculty of Engineering, UKM" },
  ] as { photo: PhotoName; title: string; meta: string }[],
};

/* ---------- Home: Through My Eyes ---------- */

export const lens = {
  label: "Through my eyes",
  title: "Me, my camera and the world",
  intro: "My masterpieces from the road, shot on whatever was in my bag.",
  // Same order as the Wix page
  items: [
    { photo: "lens-bath", place: "Hilltop view, England" }, // TODO: confirm town
    { photo: "lens-westminster", place: "Westminster, London" },
    { photo: "lens-venice", place: "Venice, Italy" },
    { photo: "lens-huangshan", place: "Above the clouds, China" }, // TODO: confirm (Huangshan?)
    { photo: "lens-ceiling", place: "Temple ceiling, China" },
    { photo: "lens-bromo", place: "Mount Bromo, Indonesia" },
    { photo: "lens-jeep", place: "Jeep ride, Bromo" },
    { photo: "lens-clouds", place: "A valley of mist" },
    { photo: "lens-great-wall", place: "Great Wall, China" },
    { photo: "lens-big-ben", place: "London, England" },
  ] as { photo: PhotoName; place: string }[],
};

/* ---------- Home: My Thoughts ---------- */

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readingTime: string;
  cover: PhotoName;
};

export const journal = {
  label: "My thoughts",
  title: "Notes from the road",
  intro: "Travel days, random thoughts and small wonders, from time to time.",
  posts: [
    {
      slug: "first-time-lost-then-found",
      title: "First Time Lost, Then Found: My European Solo Trip",
      excerpt:
        "The journey from Malaysia to the UK was not just about exploring a new land but about uncovering courage, starting with a missed flight in Doha.",
      date: "2025-04-30",
      readingTime: "4 min read",
      cover: "blog-qatar-airways",
    },
  ] as JournalPost[],
};

export const contact = {
  label: "Stay in touch",
  title: "Let's make something lovely",
  body: "Internships, collaborations, workshops, or just a travel tip. My inbox is open.",
};
