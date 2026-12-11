// All copy lives here so it is easy to edit without touching components.

export const site = {
  name: "Rhun Akulloh",
  initials: "RA",
  email: "rhunakulloh@gmail.com",
  location: "Nairobi, Kenya",
  linkedin: "https://www.linkedin.com/in/rhun-akulloh-44662628b/",
  emailSubject: "Portfolio inquiry",
};

export const hero = {
  kicker: ["Advocate of the High Court of Kenya", "Software engineer"],
  titleLine1: "Law meets",
  titleLine2: "technology.",
  bio: "I advise on the legal questions behind technology and build software that makes complex obligations easier to manage.",
  portraitCaptionLeft: "FIG. 01  /  PORTRAIT",
  portraitCaptionRight: "LAW × TECHNOLOGY",
};

export type PracticeIconName = "code" | "shield" | "document" | "contract" | "clipboard";

export const practiceAreas: {
  title: string;
  description: string;
  icon: PracticeIconName;
}[] = [
  {
    title: "Legal tech",
    description: "Designing tools that make legal workflows clearer and easier to use.",
    icon: "code",
  },
  {
    title: "Data protection & privacy",
    description: "Making privacy obligations actionable across product and operations.",
    icon: "shield",
  },
  {
    title: "Technology & IP law",
    description: "Clarifying ownership, licensing and risk as products evolve.",
    icon: "document",
  },
  {
    title: "Commercial contracts",
    description: "Drafting and reviewing agreements with the people who will use them in mind.",
    icon: "contract",
  },
  {
    title: "Regulatory compliance",
    description: "Turning requirements into controls teams can apply and document.",
    icon: "clipboard",
  },
];

export const expertise = {
  kicker: "01 / EXPERTISE",
  title: "Areas of practice",
  summary: "Legal advice and software development grounded in how teams actually work.",
};

export const about = {
  kicker: "02 / ABOUT",
  titleLine1: "Two disciplines.",
  titleLine2: "One practice.",
  lead: "I’m Rhun Akulloh, an Advocate of the High Court of Kenya and a software engineer. I bring a legal perspective to technical decisions and a builder’s perspective to legal advice.",
  body: "Whether I’m reviewing an agreement, mapping a privacy obligation, or building a tool, I start with the same question: what does the team need to decide or do next?",
  closing:
    "What drives me is making legal remedy accessible and fair for everyone, whatever their background, and helping build a society where the law exists to assist and empower.",
};

export type Education = {
  date: string;
  title: string;
  org: string;
};

export const background: {
  kicker: string;
  title: string;
  summary: string;
  education: Education[];
} = {
  kicker: "03 / EDUCATION",
  title: "Law and software",
  summary: "Legal training in Kenya, and software engineering at Moringa School.",
  education: [
    {
      date: "GRADUATED DEC 2026",
      title: "Software Engineering",
      org: "Moringa School",
    },
    {
      date: "MAY 2022 – DEC 2024",
      title: "Diploma in Advocate Training Programme",
      org: "The Kenya School of Law, Nairobi",
    },
    {
      date: "JAN 2017 – DEC 2020",
      title: "Bachelor of Law",
      org: "University of Nairobi",
    },
  ],
};

export const skills = {
  kicker: "04 / SKILLS",
  title: "Core skills",
  summary: "The working habits behind the advice and the build.",
  groups: [
    {
      title: "Research and analysis",
      items: [
        "Legal research across statutes, case law and regulations",
        "Strong grasp of legal principles and the Constitution",
        "Evaluating complex sets of legal documents",
        "Logical, critical analysis of legal issues",
      ],
    },
    {
      title: "Drafting and review",
      items: [
        "Detail-oriented drafting and review of documents",
        "Accuracy and consistency in all legal work",
        "Spotting issues, inconsistencies and risks in agreements",
      ],
    },
    {
      title: "Strategy and communication",
      items: [
        "Identifying legal issues and forming workable strategies",
        "Creative thinking on complex legal problems",
        "Conveying considerations clearly and persuasively",
        "Challenging assumptions to reach sound conclusions",
      ],
    },
    {
      title: "Professional practice",
      items: [
        "High ethical standards, confidentiality and respect for the rule of law",
        "Managing multiple tasks and files under pressure",
        "Working across cultures with sensitivity",
        "Committed to continuous learning",
      ],
    },
    {
      title: "Software engineering",
      items: [
        "Backend development",
        "Python, Django and Flask",
        "JavaScript and TypeScript",
        "Node.js",
        "React",
        "Git",
      ],
    },
    {
      title: "Data",
      items: ["PostgreSQL", "SQL"],
    },
  ],
};

export const contact = {
  kicker: "05 / CONTACT",
  title: "Let’s talk about your project.",
  body: "Tell me what you’re working on and where you could use a legal or technical perspective.",
  action: "Draft an email",
};
