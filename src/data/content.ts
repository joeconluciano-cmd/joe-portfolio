/**
 * ============================================================
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text, links, skills, projects and timeline in this file;
 *  the components read from it, so you rarely need to touch them.
 * ============================================================
 */

export const site = {
  name: "Joe Luciano",
  fullName: 'Joecon "Joe" Luciano',
  alias: "Moarck",
  // Used for SEO and social previews. Update after deploying to Vercel.
  url: "https://joeluciano.vercel.app",
  title: "Joe Luciano | IT Support & Aspiring Web Developer",
  description:
    "Portfolio of Joecon \"Joe\" Luciano, an IT Support Technician in Pasig building toward web development and AI agents.",
  email: "joeconluciano@gmail.com",
  resume: "/resume.pdf",
  location: "Pasig, Philippines",
};

export const socials = {
  github: "https://github.com/joeconluciano-cmd",
  linkedin: "https://www.linkedin.com/in/joecon-luciano-126929246/",
};

/** Navbar links. `id` must match a section's id attribute. */
export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  greeting: "Hi, I'm",
  // The typing effect cycles through these.
  roles: ["IT Support Technician", "Aspiring Web Developer", "AI Agent Builder"],
  intro:
    "I keep people and their machines working at a digital bank by day, and I build for the web by night.",
  photo: {
    src: "/images/hero.jpg",
    alt: "Portrait of Joe Luciano",
  },
};

export const about = {
  title: "From fixing tickets to building tools",
  photo: {
    src: "/images/about.jpg",
    alt: "Joe Luciano smiling",
  },
  // Each string is one paragraph.
  story: [
    "I studied Information Technology at Nueva Ecija University of Science and Technology, where I specialized in database applications programming. After graduating, I went straight to where technology meets people: the help desk.",
    "Since 2023 I've worked in IT support with WeSupport Incorporated, and I'm now assigned at UnionDigital Bank in Pasig. Every day I troubleshoot networks, accounts, devices and software, and I've learned that the best fix is the one users can do themselves.",
    "That idea pulled me into web development. I started with no-code in Framer, turned common support issues into a searchable troubleshooting guide, and then rebuilt this site in real code with Next.js. Next up: AI agents that can handle the repetitive parts of support.",
  ],
  facts: [
    { label: "Based in", value: "Pasig, Philippines" },
    { label: "Currently", value: "IT Support at UnionDigital Bank" },
    { label: "Learning", value: "React, Next.js and AI agents" },
    { label: "Also known as", value: "Moarck, in game lobbies" },
  ],
};

export type SkillGroup = {
  category: string;
  /** lucide-react icon name, mapped in components/sections/Skills.tsx */
  icon: "wrench" | "network" | "code" | "database" | "bot" | "layout";
  blurb: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "IT support & troubleshooting",
    icon: "wrench",
    blurb: "Keeping people productive and their devices healthy.",
    items: [
      "Hardware & software troubleshooting",
      "Windows & macOS support",
      "Active Directory accounts",
      "Microsoft 365",
      "Ticketing & SLAs",
      "Device imaging & setup",
    ],
  },
  {
    category: "Networking",
    icon: "network",
    blurb: "Finding out why things can't talk to each other.",
    items: ["TCP/IP & DNS", "DHCP", "Wi-Fi troubleshooting", "LAN cabling", "VPN access", "Printers on the network"],
  },
  {
    category: "Web development",
    icon: "code",
    blurb: "What I'm building toward every day.",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Git & GitHub"],
  },
  {
    category: "Databases",
    icon: "database",
    blurb: "My college specialization, still useful every week.",
    items: ["SQL", "MySQL", "Database design", "Data entry & reporting"],
  },
  {
    category: "AI tools",
    icon: "bot",
    blurb: "Using AI to work faster, and learning to build with it.",
    items: ["ChatGPT", "Claude", "Claude Code", "Prompt writing", "AI agents (learning)"],
  },
  {
    category: "Framer & no-code",
    icon: "layout",
    blurb: "Where my first portfolio and guide were born.",
    items: ["Framer", "Responsive layouts", "CMS collections", "Interactions"],
  },
];

export type Project = {
  title: string;
  summary: string;
  /** Short case-study lines: the problem, what I built, the result. */
  problem?: string;
  solution?: string;
  tags: string[];
  live?: string;
  repo?: string;
  /** Which illustrated preview to show on the card. */
  visual: "guide" | "helpdesk" | "framer" | "code" | "chatbot";
  status?: "live" | "soon";
  featured?: boolean;
  /** Spans the full row of the grid (featured projects are always wide). */
  wide?: boolean;
  /** Shows a "Try it" button that opens the chat assistant. */
  opensChat?: boolean;
};

export const projects: Project[] = [
  {
    title: "IT Troubleshooting Guide",
    summary:
      "A searchable guide to the issues I see most at the help desk, written so anyone can fix them without opening a ticket.",
    problem: "The same six problems filled the queue every week.",
    solution:
      "Step-by-step fixes for Wi-Fi and network, printers, passwords and accounts, email, slow computers and software, with instant search. First made in Framer, now rebuilt in code with checklists, copyable commands and a page for every guide.",
    tags: ["Next.js", "TypeScript", "Tailwind", "UX writing", "IT support"],
    live: "https://it-fix-guide-v2.vercel.app",
    repo: "https://github.com/joeconluciano-cmd/it-fix-guide-v2",
    visual: "guide",
    status: "live",
    featured: true,
  },
  {
    title: "Ayos, IT helpdesk",
    summary:
      "A full-stack ticket tracker for an IT team, with logins, three roles and a live dashboard. Try it with the demo accounts on the login page.",
    problem: "Support requests came in by chat and email, and nobody could see what was open, who had it, or how long it took.",
    solution:
      "Employees file tickets and follow replies. IT techs pick them up, set status and priority, and leave internal notes. Admins manage users. Every change is logged, and the dashboard charts tickets opened vs. resolved, workload and resolution time.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Recharts", "Auth & roles"],
    live: "https://ayos-71h4.vercel.app",
    repo: "https://github.com/joeconluciano-cmd/ayos",
    visual: "helpdesk",
    status: "live",
    wide: true,
  },
  {
    title: "Portfolio v1",
    summary:
      "My first portfolio, designed and published without code in Framer. It set the visual direction for this site.",
    tags: ["Framer", "No-code", "Web design"],
    live: "https://joeluciano.framer.website/",
    visual: "framer",
    status: "live",
  },
  {
    title: "Portfolio v2, in code",
    summary:
      "The site you're on: the same idea, rebuilt by hand with Next.js, TypeScript, Tailwind and a custom canvas sky.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Canvas"],
    repo: "https://github.com/joeconluciano-cmd/joe-portfolio",
    visual: "code",
    status: "live",
  },
  {
    title: "Portfolio AI chatbot",
    summary:
      "An assistant that answers questions about my experience and projects, right on this page, in English or Tagalog.",
    problem: "Recruiters have questions, and I can't always reply right away.",
    solution:
      "A Next.js API route that sends questions to Google Gemini with only this site's content as its knowledge, so it answers about me and nothing else.",
    tags: ["AI", "Gemini API", "Next.js API routes"],
    visual: "chatbot",
    status: "live",
    wide: true,
    opensChat: true,
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  place?: string;
  kind: "work" | "education";
  points: string[];
};

// Newest first.
export const timeline: TimelineItem[] = [
  {
    period: "Feb 2026 – Present",
    title: "IT Support, on assignment",
    org: "UnionDigital Bank",
    place: "Pasig",
    kind: "work",
    points: [
      "Assigned by WeSupport Incorporated to support staff at a digital bank.",
      "Resolve hardware, software, account and network issues on site.",
    ],
  },
  {
    period: "Jun 2023 – Present",
    title: "Information Technology Support I",
    org: "WeSupport Incorporated",
    kind: "work",
    points: [
      "Provide first-line technical support across client sites.",
      "Troubleshoot devices, set up workstations and keep tickets moving.",
    ],
  },
  {
    period: "2015 – 2019",
    title: "BS Information Technology",
    org: "Nueva Ecija University of Science and Technology",
    kind: "education",
    points: ["Specialization in Database Applications Programming."],
  },
];

export const contact = {
  title: "Let's work together",
  text: "Have a role, a project, or a stubborn printer? My inbox is open.",
};

/** Text for the chat assistant window (bottom-right bubble). */
export const chat = {
  title: "Ask about Joe",
  subtitle: "AI assistant, answers from this site and Joe's IT guide",
  greeting:
    "Hi! I can answer questions about Joe's work, skills and projects, or help with a common IT problem using his IT Fix Guide. Puwede ring mag-Tagalog. What would you like to know?",
  suggestions: ["What does Joe do?", "Offline ang printer ko, paano ayusin?", "How can I contact Joe?"],
  privacyNote: "Powered by Google Gemini. Please don't share personal information.",
};
