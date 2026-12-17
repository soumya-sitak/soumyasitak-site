---
title: "Cleen Street: My First Buildathon & Turning Civic Complaints into Verified Cleanups"
description: "How I built Cleen Street for the TuteDude Buildathon (CityFix) — closing the loop between citizens, cleaners, and city admins."
pubDate: 2026-12-15
category: "Software"
tags: ["buildathon", "react", "nodejs", "sqlite", "civic-tech"]
cover: "/images/blog-cleen-street.svg"
---

I recently participated in my **very first Buildathon**—the **TuteDude Buildathon** under the **CityFix ("Building better cities")** problem statement—and built **[Cleen Street](https://github.com/soumya-sitak/clean-street)**.

Unlike a typical 24-hour hackathon where you only rush a prototype, this was a **7-day sprint** focused on shipping a complete, usable product: working code, real problem validation, brand identity, a public landing page, and an end-to-end demo.

---

## The Problem: Why Civic Reporting Usually Fails

Every day, people see overflowing garbage bins, dumped waste, and dirty streets in their neighborhoods. Even when a city has a complaint portal, two things break down:

1. **Citizens report into a black hole.** You submit a form, get no clear tracking timeline, and never know if anyone actually picked it up.
2. **There is no proof or accountability.** Without before/after verification, issues get marked "closed" on paper while the street stays dirty.

The Buildathon brief specifically challenged us to **go beyond reporting**—so instead of building just a complaint form, I designed **Cleen Street** around a closed loop:

> **Report it → Clean it → Verify it**

---

## How Cleen Street Solves It

Cleen Street connects **three real-world roles** inside one full-stack web app, each with its own protected dashboard and workflow:

### 1. Citizens ("Report it" & "Verify it")
- **Snap & pin with GPS:** Upload a photo of the waste/issue and attach exact coordinates using the browser Geolocation API + OpenStreetMap.
- **Track every step:** Every submission gets a `CS-XXXXXX` tracking ID with a live status history (`Pending` → `Assigned` → `In Progress` → `Resolved`).
- **Community verification & ratings:** Once marked resolved, citizens can view the cleaner's **after-cleanup photo**, vote on whether the issue is genuinely fixed, and rate the cleanup from 1 to 5 stars.

### 2. Street Cleaners ("Clean it")
- **Neighborhood task feed:** Cleaners see open complaints nearby, accept tasks directly, and move them through `Assigned` → `In Progress` → `Resolved`.
- **Proof of work:** Resolving a ticket supports uploading an **after-image**, creating a visual before-and-after record for the community.

### 3. City Admins ("Manage & Oversee")
- **City-wide overview:** View complaint stats across statuses, assign tasks to specific cleaners, update statuses with notes, and manage records.
- **Automated notifications:** Every status update or new assignment triggers in-app notifications for the reporter and assigned cleaner automatically.

---

## Under the Hood: Tech Stack & Architecture

I wanted the app to be fast to run, require zero external database setup for judges, and work seamlessly over a public link:

- **Frontend (`/src`):** React 18, Vite, Tailwind CSS v4, Redux Toolkit (for auth, complaints, and notifications state), React Router v6 with role-based `ProtectedRoute` guards, GSAP + Swiper animations, and OpenStreetMap.
- **Backend (`/server`):** Node.js + Express REST API using Node's built-in **embedded SQLite (`node:sqlite`)** in WAL mode (`cleen.db`), pre-seeded with demo Citizen, Cleaner, and Admin accounts.
- **Auth & Media:** JWT authentication (`7d` expiry) + `bcryptjs` password hashing, and `multer` disk storage for before/after complaint photos (`/uploads`).
- **One-Click Demo & Tunnel Support:** A single `./start.sh` script starts both backend (`:4000`) and Vite (`:5173`), with Vite proxying `/api` and `/uploads` so exposing `http://localhost:5173` via `cloudflared tunnel` works instantly on any phone.

---

## What My First Buildathon Taught Me

1. **A working product isn't just backend + frontend.** Having to think about the problem statement, user trust, branding, landing page clarity, and a 2–3 minute explainer demo forced me to view the app like an actual citizen—not just a developer.
2. **Closed-loop workflows matter.** Adding the *before-and-after photo + citizen verification* step turned a generic CRUD complaint app into something that actually solves the trust gap.
3. **Keep setup friction at zero.** Using embedded `node:sqlite` and pre-seeded role accounts meant anyone (including judges) could clone the repo, run `./start.sh`, and test Citizen, Cleaner, and Admin flows in under a minute.

You can explore the full source code and try it locally on GitHub: **[soumya-sitak/clean-street](https://github.com/soumya-sitak/clean-street)**.
