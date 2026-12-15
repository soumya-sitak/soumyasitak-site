export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface SocialLink {
  label: string;
  url: string;
  category: "Code & Work" | "Writing & Media" | "Contact";
  note?: string;
}

export const profile = {
  name: "Soumya Sitak",
  handle: "soumyasitak",
  tagline: "Software Developer, Home-Lab Builder & Anime Enthusiast",
  bio: "I build web applications, tinker with Linux home servers, and write about software engineering, anime storytelling, and everything I'm learning along the way.",
  location: "India",
  email: "hello@soumyasitak.fyi",

  skills: [
    "TypeScript",
    "JavaScript",
    "Python",
    "Node.js",
    "React / Astro",
    "Docker",
    "Linux",
    "PostgreSQL",
    "Git & CI/CD",
  ],

  experience: [
    {
      role: "Software Developer",
      company: "Your Company / Freelance",
      period: "2024 – Present",
      highlights: [
        "Built and deployed full-stack web applications and REST APIs.",
        "Containerized services with Docker and automated deployments.",
        "Improved application performance and reliability.",
      ],
    },
    {
      role: "Software Engineering Intern",
      company: "Previous Organization",
      period: "2023 – 2024",
      highlights: [
        "Collaborated on frontend features and backend integrations.",
        "Wrote unit and integration tests for core workflows.",
      ],
    },
  ] as Experience[],

  education: [
    {
      degree: "B.Tech / B.E. in Computer Science",
      school: "Your University Name",
      period: "2020 – 2024",
    },
  ],

  projects: [
    {
      title: "Home Server & Self-Hosted Cloud",
      description:
        "A Linux-based home server running Docker containers, reverse proxy, and Cloudflare Tunnel for secure remote access.",
      tech: ["Ubuntu Server", "Docker", "Cloudflare Tunnel", "Nginx"],
      github: "https://github.com/soumyasitak",
      featured: true,
    },
    {
      title: "Personal Portfolio & Blog",
      description:
        "This fast, static all-in-one website built with Astro and Markdown, deployed on Cloudflare Pages.",
      tech: ["Astro", "TypeScript", "Markdown", "Cloudflare Pages"],
      github: "https://github.com/soumyasitak",
      demo: "/",
      featured: true,
    },
    {
      title: "Anime Watchlist & Tracker CLI",
      description:
        "A lightweight command-line tool to track seasonal anime episodes and export personal reviews to Markdown.",
      tech: ["Python", "SQLite", "REST API"],
      github: "https://github.com/soumyasitak",
      featured: false,
    },
  ] as Project[],

  links: [
    {
      label: "GitHub",
      url: "https://github.com/soumyasitak",
      category: "Code & Work",
      note: "Open-source projects & code",
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/soumyasitak",
      category: "Code & Work",
      note: "Work history & professional profile",
    },
    {
      label: "AniList / MyAnimeList",
      url: "https://anilist.co",
      category: "Writing & Media",
      note: "What anime I'm currently watching",
    },
    {
      label: "Email Me",
      url: "mailto:hello@soumyasitak.fyi",
      category: "Contact",
      note: "Best way to reach me directly",
    },
  ] as SocialLink[],
};
