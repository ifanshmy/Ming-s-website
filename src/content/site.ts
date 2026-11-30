import type { PhotoName } from "./photos";

/**
 * ALL copy, links and project data for the site lives here (plus one MDX file
 * per case study in ./work and per journal post in ./journal).
 * Edit this file to update the website - components never hard-code copy.
 */
export const site = {
  name: "Wong Ming Hui",
  firstName: "Ming Hui",
  role: "Mechanical & Manufacturing Engineering student",
  school: "Universiti Kebangsaan Malaysia (UKM)",
  year: "Year 3",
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
    { label: "Work", href: "/#work" },
    { label: "Highlights", href: "/#highlights" },
    { label: "Lens", href: "/#lens" },
    { label: "Journal", href: "/#journal" },
    { label: "Contact", href: "/#contact" },
  ],
  // OG images and icons cannot read CSS variables: mirror the Tier 1 raw tokens here.
  og: { ground: "#fbf7f4", ink: "#2b2130", accent: "#a8456a", soft: "#f0b9ca", blush: "#f6e7e8" },
};

export const hero = {
  eyebrow: `${site.year} · Mechanical & Manufacturing Engineering · UKM`,
  proof: [
    { value: "1st", label: "MIKEF 2025" },
    { value: "2nd", label: "6th Sustainability Challenge" },
    { value: "ASEAN", label: "Finalist, Sunway University" },
  ],
  portrait: "ming-portrait" as PhotoName,
};

export const about = {
  eyebrow: "About",
  title: "Hey, I'm Ming Hui",
  lead: "A travel soul with a backpack and a curious mind.",
  paragraphs: [
    "I'm a Year 3 Mechanical and Manufacturing Engineering student at The National University of Malaysia (UKM). Engineering is what I study, but learning goes beyond the classroom for me.",
    "I join competitions and mobility programmes and put myself in situations that stretch my abilities. Not always to win, but to grow, reflect and come back better.",
    "I also love meeting people from different backgrounds. Conversations, collaborations and shared experiences have shaped me just as much as technical knowledge has.",
  ],
  signoff: "Still learning. Still improving. Still becoming.",
  photos: ["ming-kebaya", "ming-tea-hills", "ming-thumbs-up"] as PhotoName[],
  stats: [
    { value: "4", label: "engineering projects" },
    { value: "3", label: "podiums & finals" },
    { value: "6", label: "countries in my camera roll" }, // TODO: confirm count (UK, Italy, Qatar, China, Indonesia, Singapore)
  ],
  now: {
    title: "Right now",
    body: "Assistant Researcher on the Things Sentral Project under Assoc. Prof. Dr. Mohamad Hanif bin Md Saad, building an IoT smart plug on the Things Sentral cloud. I also run hands-on workshops as an IoT trainer: Arduino (C/C++), sensors and live cloud dashboards.",
  },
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
  tags: string[];
  updated: string; // ISO date
  metrics: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "snapwatt",
    title: "SnapWatt Smart Plug",
    kicker: "Things Sentral · Team Syok Circuit",
    year: "2025",
    role: "Embedded programming & cloud integration",
    summary:
      "A modular smart plug that shows what every appliance really costs, live on the Things Sentral cloud. Designed, wired, coded and 3D-printed by three Year 3 students.",
    cover: "snapwatt-hero",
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
    kicker: "Integrated Design Project · Year 3",
    year: "2026",
    role: "Group capstone, in progress",
    summary:
      "A year-long capstone taking a sorting robot from 3D model to working prototype. It uses NFC and cloud services to identify, price and sort parcels without human error.",
    cover: "parcel-robot",
    tags: ["NFC", "Sensor fusion", "FEA", "CAD"],
    updated: "2026-11-01",
    metrics: [
      { label: "Capstone length", value: "1 yr" },
      { label: "Status", value: "Building" },
    ],
  },
  {
    slug: "pipe-climbing-robot",
    title: "Pipe Climbing Inspection Robot",
    kicker: "Integrated Project · Year 2",
    year: "2024",
    role: "Group concept design",
    summary:
      "A climbing robot concept for high-risk pipeline maintenance. We iterated the mechanical grips in 3D CAD and checked them with FEA under vertical loads.",
    cover: "pipe-robot",
    coverFit: "contain",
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

export const highlights = {
  eyebrow: "Highlights",
  title: "Rooms I've been brave in",
  intro: "Competitions, programmes and stages. Some won, all worth it.",
  items: [
    { photo: "hl-mikef", title: "1st Place", meta: "MIKEF 2025 · Faculty of Engineering, UKM" },
    { photo: "hl-sustainability", title: "2nd Prize", meta: "6th Sustainability Challenge · UKM" },
    { photo: "hl-asean-finals", title: "ASEAN Finals", meta: "Team SnapWatt · Sunway University" },
    { photo: "hl-asean-group", title: "ASEAN Finals", meta: "With finalists from across the region" },
    { photo: "hl-semicon", title: "SEMICON SEA 2025", meta: "Southeast Asia's semiconductor expo" },
    { photo: "hl-nus120", title: "#NUS120", meta: "Programme at NUS, Singapore" }, // TODO: confirm programme name
    { photo: "hl-techzoomers", title: "Tech Zoomers", meta: "Students bootcamp" },
    { photo: "hl-exhibit", title: "Syok Circuit series", meta: "Showcasing our smart plugs to judges" },
    { photo: "hl-thingssentral-trip", title: "On the road", meta: "Taking Things Sentral to new places" }, // TODO: name the event
    { photo: "hl-robot-competition", title: "National robot competition", meta: "Faculty team at UTHM" }, // TODO: confirm event name
    { photo: "hl-robot-team", title: "Competition day", meta: "Team robot, team vests" },
    { photo: "hl-warisan", title: "WaRISAN", meta: "Event night with the team" }, // TODO: describe the event
  ] as { photo: PhotoName; title: string; meta: string }[],
};

export const lens = {
  eyebrow: "Through my lens",
  title: "Me, my camera and the world",
  intro: "Small wonders from the road, shot on whatever was in my bag.",
  items: [
    { photo: "lens-big-ben", place: "London, England" },
    { photo: "lens-venice", place: "Venice, Italy" },
    { photo: "lens-bromo", place: "Mount Bromo, Indonesia" },
    { photo: "lens-great-wall", place: "Great Wall, China" },
    { photo: "lens-westminster", place: "Westminster, London" },
    { photo: "lens-huangshan", place: "Above the clouds, China" }, // TODO: confirm (Huangshan?)
    { photo: "lens-jeep", place: "Jeep ride, Bromo" },
    { photo: "lens-ceiling", place: "Temple ceiling, China" },
    { photo: "lens-clouds", place: "A valley of mist" },
    { photo: "lens-bath", place: "Hilltop view, England" }, // TODO: confirm town
  ] as { photo: PhotoName; place: string }[],
};

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readingTime: string;
  cover: PhotoName;
};

export const journal = {
  eyebrow: "Journal",
  title: "My thoughts, from time to time",
  intro: "Travel days, random thoughts and small wonders.",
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
  eyebrow: "Contact",
  title: "Let's make something lovely",
  body: "Internships, collaborations, workshops, or just a travel tip. My inbox is open.",
};
