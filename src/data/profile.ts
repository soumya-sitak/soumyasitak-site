export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  blogSlug?: string;
  cover?: string;
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  type?: string;
  location?: string;
  period: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  grade?: string;
  details?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  url: string;
  category: "Code & Work" | "Writing & Media" | "Contact";
  note?: string;
}

export const profile = {
  name: "Soumya Sitak Nayak",
  shortName: "Soumya",
  handle: "soumyasitak",
  avatar: "/avatar.jpg",
  vibeBio:
    "Cyber sentinel by day, anime aficionado by night — a passionate explorer of digital realms and animated wonders.",
  tagline: "Software Engineer | Conversational AI & API Integrations | Python & GenAI",
  headline:
    "I design and ship Conversational AI that goes from intent to a live chatbot — on WhatsApp, RCS, and voice.",
  aboutParagraphs: [
    "Over 2+ years I've built end-to-end conversational journeys: Dialogflow and Microsoft Bot Framework, NLP flows (intents, entities, contexts, fallbacks), REST/webhook integrations, and production support across omnichannel platforms.",
    "I work across the full loop — requirements → flow design → APIs → UAT → deploy → monitor → fix. Comfortable in cloud and ops (AWS, Azure, Kubernetes), debugging voice (SIP, WebRTC, RTP), and keeping bots reliable in production with Kibana, Elasticsearch, and Grafana.",
    "Day-to-day stack: Node.js, Python, SQL, Linux, Postman, ServiceNow, and Jira. I care about chatbots that don't just demo well — they ship, stay up, and actually help users.",
  ],
  bio: "I build practical conversational experiences and connect them to the systems behind them — APIs, webhooks, messaging platforms, and backend services.",
  location: "Bengaluru, India",
  email: "soumyasitak.g@gmail.com",

  skillGroups: [
    {
      group: "Conversational AI & Messaging",
      items: [
        "Dialogflow",
        "Microsoft Bot Framework",
        "WhatsApp Business Platform",
        "RCS",
        "Voice Bots",
        "NLP (Intents, Entities, Contexts, Fallbacks)",
      ],
    },
    {
      group: "Languages & Backend",
      items: [
        "Python",
        "Node.js",
        "JavaScript",
        "FastAPI",
        "Express",
        "SQL",
        "Bash",
        "REST APIs",
        "Webhooks",
        "JSON",
      ],
    },
    {
      group: "Cloud, DevOps & Observability",
      items: [
        "AWS",
        "Azure",
        "Linux",
        "Docker",
        "Kubernetes",
        "Helm",
        "Jenkins",
        "Grafana",
        "Prometheus",
        "Kibana",
        "Elasticsearch",
        "Git",
      ],
    },
    {
      group: "Voice, Networking & Tooling",
      items: [
        "SIP",
        "WebRTC",
        "RTP",
        "Wireshark",
        "tcpdump",
        "Postman",
        "ServiceNow",
        "Jira",
      ],
    },
    {
      group: "Data & GenAI",
      items: ["Ollama", "NumPy", "Pandas", "scikit-learn", "Jupyter"],
    },
  ] as SkillGroup[],

  skills: [
    "Dialogflow",
    "Microsoft Bot Framework",
    "WhatsApp Business Platform",
    "Python",
    "Node.js",
    "FastAPI",
    "REST APIs & Webhooks",
    "SQL",
    "AWS & Azure",
    "Docker & Kubernetes",
    "SIP / WebRTC / RTP",
    "Kibana / Elasticsearch / Grafana",
  ],

  experience: [
    {
      role: "Conversational Platform Developer",
      company: "OneXtel",
      type: "Full-time",
      location: "Bengaluru, Karnataka, India · On-site",
      period: "Aug 2026 – Present",
      highlights: [
        "Building and integrating conversational AI platforms, omnichannel messaging journeys (WhatsApp, RCS), and backend APIs in production.",
        "Working across requirements, flow design, webhook integrations, UAT, deployment, and production monitoring.",
      ],
    },
    {
      role: "Conversational Platform Developer",
      company: "Exotel",
      type: "Full-time",
      location: "Bengaluru, Karnataka, India · On-site",
      period: "Jan 2024 – Jul 2026",
      highlights: [
        "Designed, built, and shipped end-to-end chatbot solutions using Dialogflow and Microsoft Bot Framework across WhatsApp, RCS, and voice.",
        "Built NLP journeys (intents, entities, contexts, fallbacks), REST APIs, and webhook integrations from UAT to live production.",
        "Integrated Node.js and Python backends, debugged voice stacks (SIP, WebRTC, RTP), and supported cloud/DevOps workflows across AWS, Azure, Kubernetes, and CI/CD.",
        "Owned production reliability with Kibana, Elasticsearch, and Grafana monitoring, incident handling, RCAs, and release notes.",
      ],
    },
    {
      role: "Cybersecurity Intern",
      company: "Nikistian Media Pvt Ltd.",
      type: "Internship",
      location: "Remote",
      period: "Sep 2023 – Nov 2023",
      highlights: [
        "Worked on practical cybersecurity concepts, vulnerability identification, security assessment, and defensive security practices.",
      ],
    },
  ] as Experience[],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech), Electrical Engineering",
      school: "Parala Maharaja Engineering College, Berhampur",
      period: "Jul 2019 – Jul 2023",
      grade: "8.8 CGPA",
    },
    {
      degree: "Class 12, Science",
      school: "Jawahar Navodaya Vidyalaya (JNV)",
      period: "Feb 2017 – Apr 2018",
      grade: "83%",
      details: "Activities and societies: NCC Captain, Football",
    },
  ] as Education[],

  projects: [
    {
      title: "Cleen Street (Buildathon)",
      description:
        "Civic cleanliness platform built for the TuteDude Buildathon (CityFix) connecting citizens, cleaners, and city admins — Report it, Clean it, Verify it with GPS, before/after photos, and live tracking.",
      tech: ["React", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "SQLite", "JWT"],
      github: "https://github.com/soumya-sitak/clean-street",
      demo: "https://cleanstreet.soumyasitak.dev",
      blogSlug: "/blog/cleen-street-buildathon",
      cover: "/images/blog-cleen-street.svg",
      featured: true,
    },
    {
      title: "Centralized Monitoring Hub",
      description:
        "Zero-cost, unified monitoring system for servers and apps on Oracle Cloud Free Tier using Beszel, Uptime Kuma, Docker, and Cloudflare Tunnel — with zero exposed ports.",
      tech: ["Beszel", "Uptime Kuma", "Docker", "Oracle Cloud", "Cloudflare Tunnel"],
      demo: "https://status.soumyasitak.dev/status/home",
      blogSlug: "/blog/centralized-monitoring",
      cover: "/images/project-monitoring.jpg",
      featured: true,
    },
    {
      title: "Employee Management System",
      description:
        "Full-stack employee management application with a React frontend, Node.js REST API, and PostgreSQL — packaged with Docker, Kubernetes, Helm, Jenkins CI/CD, and Prometheus/Grafana monitoring.",
      tech: ["React", "Node.js", "PostgreSQL", "Docker", "Kubernetes", "Helm", "Jenkins", "Grafana"],
      github: "https://github.com/soumya-sitak/employee-management-system",
      cover: "/images/project-ems.svg",
      featured: false,
    },
    {
      title: "WhatsApp Ticket Bot",
      description:
        "Multi-account WhatsApp group bot that turns /raise issue reports into AI-summarized email tickets. Runs isolated Docker services and sessions per WhatsApp account with attachment support and ticket history.",
      tech: ["Node.js", "whatsapp-web.js", "Docker Compose", "AI Summarization", "Nodemailer"],
      github: "https://github.com/soumya-sitak/WhatsApp-ticket-bot",
      blogSlug: "/blog/whatsapp-ticket-bot",
      cover: "/images/blog-whatsapp-bot.svg",
      featured: true,
    },
    {
      title: "Java-Compatible AES-GCM API",
      description:
        "FastAPI service that encrypts and decrypts UTF-8 text using an AES-GCM payload format designed to interoperate seamlessly with a Java implementation.",
      tech: ["Python", "FastAPI", "AES-GCM", "Cryptography", "REST API"],
      github: "https://github.com/soumya-sitak/java-compatible-aes-gcm-api",
      cover: "/images/project-aes.svg",
      featured: true,
    },
    {
      title: "Friend Monitor",
      description:
        "Mutual-consent Android and backend project for paired users to share selected live status and telemetry through a self-hosted service.",
      tech: ["Kotlin", "Jetpack Compose", "Node.js", "PostgreSQL", "WebSockets", "Docker"],
      github: "https://github.com/soumya-sitak/friend-monitor",
      demo: "https://friendmonitor.soumyasitak.dev",
      cover: "/images/project-friend-monitor.jpg",
      featured: false,
    },
    {
      title: "IP Sweep",
      description:
        "Lightweight Bash utility that checks a /24 network range for hosts responding to ICMP ping for authorized network diagnostics.",
      tech: ["Bash", "Linux", "Networking"],
      github: "https://github.com/soumya-sitak/ip-sweep",
      featured: false,
    },
  ] as Project[],

  links: [
    {
      label: "GitHub (@soumya-sitak)",
      url: "https://github.com/soumya-sitak",
      category: "Code & Work",
      note: "Repositories, backend APIs, Docker & automation projects",
    },
    {
      label: "LinkedIn (soumyasitak)",
      url: "https://www.linkedin.com/in/soumyasitak/",
      category: "Code & Work",
      note: "Experience, conversational AI work & professional profile",
    },
    {
      label: "X / Twitter (@soumyasitak_)",
      url: "https://x.com/soumyasitak_",
      category: "Writing & Media",
      note: "Quick thoughts on tech, builds & anime",
    },
    {
      label: "Instagram (@soumyasitak_)",
      url: "https://instagram.com/soumyasitak_",
      category: "Writing & Media",
      note: "Personal updates & snapshots",
    },
    {
      label: "Email Me",
      url: "mailto:soumyasitak.g@gmail.com",
      category: "Contact",
      note: "soumyasitak.g@gmail.com",
    },
  ] as SocialLink[],
};
