---
title: "Turning an Old PC into a Home Server"
description: "Notes on setting up Ubuntu Server, Docker, SSH keys, and exposing services safely with Cloudflare Tunnel."
pubDate: 2026-12-10
category: "Software"
tags: ["linux", "docker", "homelab"]
cover: "/images/blog-home-server.svg"
---

Building a home server is one of the best ways to learn networking, Linux, and deployment without paying monthly cloud bills.

## What I Used
- **OS:** Ubuntu Server LTS
- **Containers:** Docker & Docker Compose
- **Remote Access:** Tailscale (private) and Cloudflare Tunnel (public)

## Key Takeaways
1. Always set a static local IP via DHCP reservation on your router.
2. Disable SSH password login and use SSH keys instead.
3. Keep your static portfolio on Cloudflare Pages so it stays online 24/7, and use your home server for APIs and experiments.
