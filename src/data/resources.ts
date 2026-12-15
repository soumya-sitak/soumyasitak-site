export type ResourceCategory = "Anime" | "Software" | "Downloads" | "Dev Tools";

export interface ResourceItem {
  name: string;
  url: string;
  category: ResourceCategory;
  description: string;
  tags: string[];
}

export const resources: ResourceItem[] = [
  // Anime
  {
    name: "AniList",
    url: "https://anilist.co",
    category: "Anime",
    description: "Clean modern tracker for anime & manga watchlists, seasonal schedules, and community reviews.",
    tags: ["tracking", "seasonal", "manga"],
  },
  {
    name: "MyAnimeList",
    url: "https://myanimelist.net",
    category: "Anime",
    description: "Largest anime & manga database for ratings, episode guides, staff credits, and recommendations.",
    tags: ["database", "reviews", "rankings"],
  },
  {
    name: "LiveChart.me",
    url: "https://www.livechart.me",
    category: "Anime",
    description: "Air-time countdowns and seasonal anime charts with official streaming links.",
    tags: ["schedule", "countdown", "seasonal"],
  },
  {
    name: "Crunchyroll",
    url: "https://www.crunchyroll.com",
    category: "Anime",
    description: "Official simulcast streaming platform for current and classic anime series.",
    tags: ["streaming", "simulcast"],
  },

  // Software
  {
    name: "Ninite",
    url: "https://ninite.com",
    category: "Software",
    description: "Bulk-install or update essential Windows apps silently in one click with zero bloatware.",
    tags: ["windows", "installer", "automation"],
  },
  {
    name: "AlternativeTo",
    url: "https://alternativeto.net",
    category: "Software",
    description: "Find free and open-source alternatives to any paid desktop or web software.",
    tags: ["open-source", "discovery"],
  },
  {
    name: "F-Droid",
    url: "https://f-droid.org",
    category: "Software",
    description: "Trusted catalog of free and open-source Android apps without ads or trackers.",
    tags: ["android", "foss"],
  },
  {
    name: "Awesome Selfhosted",
    url: "https://awesome-selfhosted.net",
    category: "Software",
    description: "Curated directory of self-hosted software you can run on your own Linux server or Docker.",
    tags: ["self-hosted", "docker", "linux"],
  },

  // Downloads & Utilities
  {
    name: "Ventoy",
    url: "https://www.ventoy.net",
    category: "Downloads",
    description: "Create one bootable USB drive and just drop multiple Linux/Windows ISO files onto it.",
    tags: ["bootable-usb", "linux", "iso"],
  },
  {
    name: "7-Zip",
    url: "https://www.7-zip.org",
    category: "Downloads",
    description: "Lightweight, fast, open-source file archiver for .zip, .7z, .tar, and .rar files.",
    tags: ["archiver", "open-source"],
  },
  {
    name: "LocalSend",
    url: "https://localsend.org",
    category: "Downloads",
    description: "Open-source AirDrop alternative to send files fast between Linux, Windows, Android, and iOS over local Wi-Fi.",
    tags: ["file-transfer", "cross-platform"],
  },
  {
    name: "OBS Studio",
    url: "https://obsproject.com",
    category: "Downloads",
    description: "Free, open-source screen recording and live streaming tool.",
    tags: ["recording", "streaming", "open-source"],
  },

  // Dev Tools
  {
    name: "Postman / Hoppscotch",
    url: "https://hoppscotch.io",
    category: "Dev Tools",
    description: "Fast open-source API testing client right in your browser for REST, GraphQL, and WebSockets.",
    tags: ["api", "testing", "webhooks"],
  },
  {
    name: "Excalidraw",
    url: "https://excalidraw.com",
    category: "Dev Tools",
    description: "Quick hand-drawn style whiteboard for architecture diagrams, bot flows, and system design.",
    tags: ["diagrams", "whiteboard"],
  },
  {
    name: "CyberChef",
    url: "https://gchq.github.io/CyberChef/",
    category: "Dev Tools",
    description: "Swiss-army knife in the browser for Base64, JSON, encryption, hashing, and payload debugging.",
    tags: ["encoding", "crypto", "debugging"],
  },
];
