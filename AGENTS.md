## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Verify changes with:

```
npm run build
```

This builds the static site into `dist/` (including `sitemap-index.xml`, `rss.xml`, and `404.html`). The site is deployed on Cloudflare Assets (`wrangler.jsonc` serves `./dist`).

## What's in This Repo

- `src/data/profile.ts` — Single source of truth for profile info, skills, experience, education, projects, and social links. Updating this updates Home, Portfolio, Resume, Links, `HeroChat`, and `Terminal` automatically.
- `src/data/resources.ts` — Curated links for `/resources` (`Anime`, `Software`, `Downloads`, `Dev Tools`).
- `src/content/blog/*.md` — Markdown blog posts validated by `src/content.config.ts`.
- `src/content.config.ts` — Blog collection schema: `title`, `description`, `pubDate`, `category` (`"Software" | "Anime" | "Life"`), `tags`, and optional `cover`.
- `src/layouts/BaseLayout.astro` — Shared shell: header nav, footer (with live Uptime Kuma status pill), toast helper (`window.showToast`), canonical URL, Open Graph / Twitter tags, RSS link, and optional `jsonLd`.
- `src/components/CommandPalette.astro` — `Ctrl K` / `Cmd K` modal for page jumps, copying email, and toggling theme.
- `src/components/HeroChat.astro` — Client-side scripted portfolio bot on the home page (reads `profile.ts` + blog posts). Update its `specificProjects` matchers whenever projects are added or removed.
- `src/pages/`
  - `index.astro` — Home page (hero, `HeroChat`, highlights, stack, featured projects, latest writing, `Person` JSON-LD).
  - `portfolio.astro` — Full project grid from `profile.projects`.
  - `resume.astro` — Printable resume from `profile.ts` with `Person` JSON-LD.
  - `blog/index.astro` — Searchable, category-filterable blog list with reading time and RSS link.
  - `blog/[slug].astro` — Centered article view with hero cover, collapsible TOC (3+ headings), reading time, copy-code buttons, related posts by tag, prev/next nav, and `BlogPosting` JSON-LD.
  - `now.astro` — Current focus page (`/now`).
  - `terminal.astro` — Safe client-side simulated terminal (`/terminal`) reading `profile.ts` + blog posts.
  - `resources.astro` — Searchable, filterable resources directory.
  - `links.astro` — Social links, copy-email button, and `mailto:` contact form.
  - `rss.xml.ts` — Blog RSS feed generated with `@astrojs/rss`.
  - `404.astro` — Custom 404 page.
- `src/styles/global.css` — Single stylesheet with CSS variables for light and dark themes (`[data-theme="dark"]`).
- `public/images/` — Project and blog cover/inline images. Keep this directory free of unused assets when removing projects or posts.
- `public/robots.txt` — Points crawlers to `https://soumyasitak.dev/sitemap-index.xml`.
- `astro.config.mjs` — Sets `site: 'https://soumyasitak.dev'` and enables `@astrojs/sitemap`.

## How Things Should Be Made

### Blog Posts
1. Create a Markdown file in `src/content/blog/<slug>.md` matching the schema in `src/content.config.ts`.
2. Store cover and inline images in `public/images/` and reference them with root-relative paths (e.g. `/images/blog-topic.jpg`).
3. Prefer `.jpg` or `.png` for covers so social link previews (`og:image` / `twitter:image`) work directly. If a post uses an `.svg` cover, `BaseLayout.astro` automatically falls back to `/avatar.jpg` for social previews and JSON-LD.
4. Generated illustrations should match the site palette: dark slate background (`#0b0f16`) with teal accents (`#14b8a6` / `#5eead4`), minimal vector/editorial style, and no garbled text or watermarks.
5. Keep body text **left-aligned** (not justified) for readability. Blog articles use `.post-article` (`max-width: 780px; margin: 0 auto;`), and `.prose img` is constrained to `max-width: 100%; height: auto;` so images align cleanly with the text column.
6. Never publish employer-confidential details, secrets, or internal security configurations. Keep workplace/security write-ups general and constructive.

### Styling & Layout
- Reuse existing CSS variables (`--bg`, `--bg-elevated`, `--bg-subtle`, `--text`, `--text-muted`, `--border`, `--accent`, `--accent-soft`, `--accent-ink`) so both light and dark modes stay consistent.
- Match existing border radii (`--radius`, `--radius-sm`) and button/pill patterns (`.btn`, `.btn-primary`, `.pill`, `.badge-*`).

### SEO & Assets
- Always pass `title`, `description`, and (when applicable) `image`, `imageAlt`, `type`, `pubDate`, and `jsonLd` to `BaseLayout`.
- When removing a project or blog post, also delete its unused images in `public/images/` and any dead matchers in `src/components/HeroChat.astro`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
