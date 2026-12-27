/** Everything the site says about you lives here, so it can be edited in one place. */

export const me = {
  name: "Rayhaan Farooq",
  url: "https://rayhaanfarooq.com",
  description:
    "Rayhaan Farooq is an incoming Software Engineer Intern on the Loblaw Digital GenAI Team and a computer science student at Carleton. He is building Local Inference, a one-click way to run open-weight models on your own GPU.",
  email: "rayhaanfarooq@outlook.com",
  github: "https://github.com/rayhaanfarooq",
  linkedin: "https://www.linkedin.com/in/rayhaanfarooq/",
  resume: "/documents/Rayhaan_Farooq_Resume_2027.pdf",
};

export type Tint = "orange" | "yellow" | "blue" | "pink" | "green";

export type Stop = {
  /** Airport code printed on the luggage tag. */
  code: string;
  city: string;
  dates: string;
  tint: Tint;
  company: string;
  /** A square picture in public/logos. */
  logo: string;
  role: string;
  /** Wrap the part worth remembering in **double asterisks** to make it bold. */
  points: string[];
  post?: { slug: string; label: string };
};

/** Newest first. Up to four short points each; the résumé has the rest. */
export const stops: Stop[] = [
  {
    code: "YYZ",
    city: "Toronto",
    dates: "Incoming, Jan to Apr 2027",
    tint: "orange",
    company: "Loblaw Digital",
    logo: "/logos/loblaw-digital.png",
    role: "Software Engineer Intern, Generative AI",
    points: [
      "I’ll be working on **Generative AI solutions** for stores, warehouses and other parts of the business.",
    ],
  },
  {
    code: "YYZ",
    city: "Toronto",
    dates: "May to Dec 2026",
    tint: "green",
    company: "Fullscript",
    logo: "/logos/fullscript.png",
    role: "Software Engineer Intern, AI Agents",
    points: [
      "Led Storefront Protocols for Assist, an AI agent, from start to finish. Practitioners made **1,390 protocols** with it in two weeks, building them 70 to 85% faster.",
      "Designed the workflow Assist uses to propose protocols. It went from **34 to 514 calls a day** in its first week.",
      "Brought a clinical database into Assist’s research, cutting what the model reads by **95 to 99%** and that step’s AI costs by over 90%.",
      "Built evals that catch prompts getting worse, and tracing that uncovered **5 to 15% of AI spend** nobody could see.",
    ],
    post: {
      slug: "building-storefront-protocols-with-ai-at-fullscript",
      label: "How I built Storefront Protocols",
    },
  },
  {
    code: "YYZ",
    city: "Toronto",
    dates: "Sep to Dec 2025",
    tint: "yellow",
    company: "Shopify",
    logo: "/logos/shopify.png",
    role: "Software Engineer Intern, People, HR & Talent Engineering",
    points: [
      "Built the matching engine that places interns on teams. A four-week job now takes **under 10 minutes**.",
      "Built a Rails platform that replaced **15+ spreadsheets** for 300+ interns and 40+ staff.",
    ],
    post: {
      slug: "building-a-matching-engine-at-shopify",
      label: "How the matching engine works",
    },
  },
  {
    code: "YYZ",
    city: "Toronto",
    dates: "May to Aug 2025",
    tint: "pink",
    company: "Ross Video",
    logo: "/logos/ross.png",
    role: "Software Engineer Intern, AI Tools & Test Automation",
    points: [
      "Built an internal chatbot that answers questions from company docs, used by **20+ people** across departments.",
      "Automated the ingestion of 100+ documents, replacing **over 90%** of the manual work.",
    ],
    post: {
      slug: "what-ross-video-taught-me-about-building-useful-rag-systems",
      label: "What I learned about useful RAG",
    },
  },
  {
    code: "YOW",
    city: "Ottawa",
    dates: "Sep 2024 to Apr 2026",
    tint: "blue",
    company: "Carleton University",
    logo: "/logos/carleton.png",
    role: "Teaching Assistant, Data Structures & Algorithms",
    points: [
      "Taught Java and algorithms to **200+ students** over two academic years.",
    ],
  },
];

export const education: Stop = {
  code: "YOW",
  city: "Ottawa",
  dates: "Sep 2023 to Apr 2028",
  tint: "blue",
  company: "Carleton University",
  logo: "/logos/carleton.png",
  role: "Honours BSc in Computer Science",
  points: ["CGPA of **3.95 out of 4**.", "Focus on AI and machine learning."],
};

/** How you work with AI. The four steps line up with the drawing in FlightPlan.tsx. */
export const agentic: {
  intro: string;
  /** Their logos are in ToolIcons.tsx. */
  tools: string;
  steps: { name: string; me: boolean; model?: string; text: string }[];
  habits: { name: string; text: string }[];
  post: { slug: string; label: string };
} = {
  intro:
    "I treat AI like an intern: quick, keen and only as good as its brief. My agentic SDLC has several agents working at once, with me in the loop from the first plan to the final merge.",
  tools:
    "I’m very familiar with **Cursor, Claude Code, Copilot and Antigravity**, and I experiment with them all the time to see what each one does best.",
  steps: [
    {
      name: "Plan",
      me: true,
      model: "Reasoning model",
      text: "I bring the context, and an expensive model that’s good at thinking drafts the plan.",
    },
    {
      name: "Review the plan",
      me: true,
      text: "I question it, change it and send it back. We go around until I agree with it.",
    },
    {
      name: "Build",
      me: false,
      model: "Cheaper models",
      text: "Each agent takes one piece. That’s a section, an MR or a ticket, depending on the size.",
    },
    {
      name: "Review the code",
      me: true,
      text: "I read what comes back before anything merges. If my name’s on it, it’s my code.",
    },
  ],
  habits: [
    {
      name: "Clean context",
      text: "Each agent sees the files and decisions its piece needs, and nothing else.",
    },
    {
      name: "Clean prompts",
      text: "One job per chat, with a goal, limits and what done looks like. The plan carries the memory.",
    },
  ],
  post: {
    slug: "agentic-coding-with-ai-as-an-intern",
    label: "Read how I work with AI",
  },
};

export type ArtName =
  | "local"
  | "market"
  | "forge"
  | "jobber"
  | "herb"
  | "raven"
  | "flash"
  | "derm";

export type Project = {
  title: string;
  date: string;
  art: ArtName;
  text: string;
  tech: string;
  link?: { href: string; label: string };
  links?: { href: string; label: string }[];
  /** The one project shown largest, above the highlights. */
  featured?: boolean;
  /** Shown first and larger, under “Highlights”. Works best with three. */
  highlight?: boolean;
};

/** What the hero is selling right now. */
export const building = {
  kicker: "Now building",
  name: "Local Inference",
  text: "One click loads an open-weight model onto your GPU and serves it locally. No API keys. Prompts and models stay on your machine.",
  links: [
    { href: "https://local-inference.netlify.app", label: "Visit the site" },
    {
      href: "https://github.com/rayhaanfarooq/local-inference",
      label: "View on GitHub",
    },
  ],
};

export const projects: Project[] = [
  {
    title: "Local Inference",
    date: "December 2026",
    art: "local",
    text: "One click loads an open-weight model onto your GPU and serves a local OpenAI-compatible API. Single GPU by default. Prompts stay on your machine.",
    tech: "Python, PyTorch, FastAPI, Transformers",
    links: [
      { href: "https://local-inference.netlify.app", label: "Visit the site" },
      {
        href: "https://github.com/rayhaanfarooq/local-inference",
        label: "View on GitHub",
      },
    ],
    featured: true,
  },
  {
    title: "Herb",
    date: "January 2025",
    art: "herb",
    text: "A remote-controlled rover for disaster response. My team of four took 3rd place at uOttaHack 7.",
    tech: "Python, QNX, Raspberry Pi",
    link: {
      href: "/blog/herb-was-my-first-real-hardware-project",
      label: "Read the story",
    },
    highlight: true,
  },
  {
    title: "WhatsUpMarket",
    date: "September 2026",
    art: "market",
    text: "Real-time market data for 1,000+ users. Python classifiers read the financial news and send alerts to Discord.",
    tech: "Python, PostgreSQL, Cloudflare, Alpha Vantage",
    link: {
      href: "https://whatsupmarket.netlify.app",
      label: "Visit the site",
    },
    highlight: true,
  },
  {
    title: "Forge",
    date: "January 2026",
    art: "forge",
    text: "Writes the tests your Python code is missing, using 60 to 80% fewer AI tokens than testing everything.",
    tech: "Python, TypeScript, React, SQLite",
    link: {
      href: "/blog/building-forge-by-treating-llms-like-infrastructure",
      label: "Read the story",
    },
    highlight: true,
  },
  {
    title: "Jobber",
    date: "November 2025",
    art: "jobber",
    text: "Spots new job postings and tells a Discord community of 1,000+ people. It runs on a Raspberry Pi.",
    tech: "Go, Cloudflare Workers, Discord",
  },
  {
    title: "RavenHaven",
    date: "March 2025",
    art: "raven",
    text: "Helps Carleton students find out what campus clubs are up to.",
    tech: "React, Ruby on Rails, PostgreSQL, AWS",
  },
  {
    title: "Flash.AI",
    date: "Fall 2024",
    art: "flash",
    text: "Turns your notes into flashcards. Open source.",
    tech: "Next.js, Firebase, OpenAI, Stripe",
    link: { href: "https://flashaii.netlify.app", label: "Visit the site" },
  },
  {
    title: "DermAI",
    date: "January 2025",
    art: "derm",
    text: "An AI-powered dermatology tool, built as a full-stack web app.",
    tech: "Next.js, Firebase, OpenAI, Stripe",
  },
];

/** What each group of stickers is stuck on. */
export type Luggage = "laptop" | "skincare" | "passport" | "backpack";

export const skills: { topic: string; on: Luggage; words: string[] }[] = [
  {
    topic: "Languages",
    on: "laptop",
    words: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Go",
      "Java",
      "Ruby",
      "Elixir",
      "C",
      "C++",
      "SQL",
      "Haskell",
      "Rust",
    ],
  },
  {
    topic: "Frameworks",
    on: "skincare",
    words: [
      "React",
      "Next.js",
      "Node.js",
      "Ruby on Rails",
      "Phoenix",
      "Tailwind CSS",
      "GraphQL",
    ],
  },
  {
    topic: "Data and cloud",
    on: "passport",
    words: [
      "PostgreSQL",
      "MySQL",
      "Kafka",
      "OpenSearch",
      "Turbopuffer",
      "AWS",
      "GCP",
      "Kubernetes",
    ],
  },
  {
    topic: "Tools",
    on: "backpack",
    words: [
      "Docker",
      "Git",
      "Jenkins",
      "Linux",
      "QNX",
      "Grafana",
      "OpenTelemetry",
      "Langfuse",
      "Stripe",
    ],
  },
];

/** Boarding passes for what comes next. */
export const exploring: { code: string; name: string; text: string }[] = [
  {
    code: "INF",
    name: "AI inference",
    text: "What happens after a model is trained: serving it quickly, on hardware you already have. Local Inference is the project I’m building for that.",
  },
  {
    code: "OPS",
    name: "Cloud infrastructure and DevOps",
    text: "How software gets shipped, scaled and kept running once the code is written.",
  },
];

export type StampShape = "box" | "round" | "oval" | "hexagon";

/** Stamps in the passport. Add one here and it gets its own spot on the page. */
export const countries: {
  name: string;
  hello: string;
  shape: StampShape;
  ink: string;
  tilt: number;
}[] = [
  { name: "Turkey", hello: "Merhaba", shape: "oval", ink: "#b3261e", tilt: -7 },
  {
    name: "Morocco",
    hello: "Salam",
    shape: "hexagon",
    ink: "#1c6b45",
    tilt: 4,
  },
  { name: "Spain", hello: "Hola", shape: "round", ink: "#b4531a", tilt: -4 },
  { name: "Poland", hello: "Cześć", shape: "box", ink: "#7a2f6b", tilt: 5 },
  { name: "Austria", hello: "Servus", shape: "round", ink: "#1f5fa8", tilt: 9 },
  { name: "Italy", hello: "Ciao", shape: "oval", ink: "#1c6b45", tilt: -6 },
  {
    name: "Germany",
    hello: "Hallo",
    shape: "hexagon",
    ink: "#12372f",
    tilt: -5,
  },
  { name: "France", hello: "Bonjour", shape: "box", ink: "#1f5fa8", tilt: 3 },
  { name: "Netherlands", hello: "Hoi", shape: "box", ink: "#b4531a", tilt: -4 },
];

/** Your time running sponsorship. The numbers go on the goose's slide. */
export const sponsorship = {
  role: "2× Sponsorship Coordinator",
  dates: "Nov 2023 to Nov 2025",
  events: {
    cuHacking: "https://cuhacking.ca",
    hackTheHill: "https://hackthehill.com",
  },
  numbers: [
    { value: "$110K+", label: "raised" },
    { value: "20+", label: "sponsors" },
    { value: "1,400+", label: "attendees" },
    { value: "50+", label: "people on the team" },
  ],
  work: [
    {
      name: "Preparation",
      text: "Before a meeting, I worked out what the company would want from a hackathon and what I was going to ask for.",
    },
    {
      name: "Slide decks",
      text: "I put together the decks we pitched with: who we are, who shows up and what a sponsor gets out of it.",
    },
    {
      name: "Networking",
      text: "I introduced myself to people I’d never met, followed up and kept those relationships going.",
    },
  ],
  lesson:
    "It taught me to be an excellent communicator: listen first, keep it simple and ask clearly for what you need. That works as well in a design review as it does in a pitch.",
};

export type Outing = {
  name: string;
  date: string;
  text: string;
  href?: string;
};

export const outings: Outing[] = [
  {
    name: "uOttaHack 7",
    date: "January 2025",
    text: "3rd place with Herb, the disaster response rover.",
    href: "https://github.com/Ariz-Kazani/uOttaHack7",
  },
  {
    name: "IEEE SPAC pitch competition",
    date: "November 2024",
    text: "Pitched Jodi, a plug-and-play rebate system for businesses.",
  },
  {
    name: "ENGCOMM, Montréal",
    date: "October 2024",
    text: "A team case competition, one province over.",
  },
  {
    name: "DreamLaunch",
    date: "November 2023",
    text: "Took MonsTerra further, an app that pays people back for buying green.",
  },
  {
    name: "Discover Technata Hacks",
    date: "October 2023",
    text: "Where MonsTerra started.",
    href: "https://www.kanatanorthba.com/students-win-gold-with-green-tech-pitch-at-knba-hackathon/",
  },
];
