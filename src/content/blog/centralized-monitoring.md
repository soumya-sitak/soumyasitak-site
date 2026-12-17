---
title: "Building a Zero-Cost, Unified Monitoring Hub on Oracle Cloud: Beszel + Uptime Kuma + Cloudflare Tunnel"
description: "How I built a centralized, lightweight monitoring system for all my servers and apps on Oracle Cloud Free Tier — without burning 1GB RAM on Grafana."
pubDate: 2026-12-17
category: "Software"
tags: ["devops", "self-hosted", "docker", "oracle-cloud", "cloudflare-tunnel", "sysadmin"]
cover: "/images/blog-monitoring-system.svg"
---

When running side projects, personal APIs, and home-server experiments across different environments, monitoring usually becomes an afterthought until something silently crashes at 2 AM.

I needed a **centralized, single-pane-of-glass monitoring system** to watch all my infrastructure—including my DNS server, web apps, and background APIs. But there was a catch: I wanted to host it on an **Oracle Cloud Always Free VM** (1 OCPU, 1 GB RAM), completely free, with zero exposed ports to the open internet.

Here is how I architected and built it, why I skipped Prometheus and Grafana, and how having a centralized hub transformed my setup.

---

## The Architecture: How It Works

Instead of opening firewall ports or deploying a bloated enterprise telemetry pipeline, the entire system runs inside Docker on a single VM and is securely bridged to the web via **Cloudflare Tunnel (`cloudflared`)**:

```
 [ Your Apps & Systems ]             [ Central Oracle Cloud VM ]              [ Cloudflare Zero Trust ]
 
  ┌──────────────────┐               ┌────────────────────────┐               ┌───────────────────────┐
  │  Remote Server / │ ──Agent Data──►     Beszel Hub         │               │ metrics.domain.dev    │
  │  Local Docker VM │               │     (Port 8090)        │ ──Tunnel──►   │ (Protected by Email   │
  └──────────────────┘               └──────────┬─────────────┘               │  OTP Login)           │
                                                │ UNIX Socket                 └───────────────────────┘
                                     ┌──────────▼─────────────┐
                                     │     Beszel Agent       │
                                     │   (Host Telemetry)     │
                                     └────────────────────────┘
                                     ┌────────────────────────┐               ┌───────────────────────┐
                                     │    Uptime Kuma         │ ──Tunnel──►   │ status.domain.dev     │
                                     │  (Availability & Ping) │               │ (Public Status Page   │
                                     │     (Port 3001)        │               │  & Instant Alerts)    │
                                     └────────────────────────┘               └───────────────────────┘
```

The system combines two complementary layers:
1. **Inside-Out (Resource Metrics):** **Beszel** monitors host health (CPU, RAM, Disk, Network, and per-container Docker stats).
2. **Outside-In (Availability & Synthetic Checks):** **Uptime Kuma** pings services every 60 seconds, tests HTTP endpoints, verifies API response bodies, and checks DNS query ports.

---

## The Big Decision: Why NOT Prometheus + Grafana?

Grafana and Prometheus are industry standards for enterprise clusters. But running them on a standard free-tier instance (`VM.Standard.E2.1.Micro` with 1 GB of RAM) is practically impossible:

| Dimension | Prometheus + Grafana + Node Exporter | Beszel + Uptime Kuma |
| :--- | :--- | :--- |
| **Idle RAM Footprint** | **~500 MB – 750 MB** (High risk of Linux OOM kills) | **~60 MB – 80 MB total** combined |
| **Architecture** | Heavy time-series database with WAL compaction | Lightweight Go binary + fast SQLite storage |
| **Agent Communication**| Scraping over open HTTP ports | Direct UNIX socket or authenticated agent token |
| **Setup Complexity** | Complex scrape targets, YAML alert rules, PromQL | Up in 2 minutes via a single `docker-compose.yml` |
| **Public Status Pages** | Requires separate tooling / plugins | Native, beautiful, out-of-the-box public status pages |
| **Alerting** | Requires configuring a separate Alertmanager daemon | 1-click built-in webhooks (Telegram, Discord, Email) |

On a 1 GB RAM machine, the Prometheus/Grafana stack leaves virtually zero room for real workloads. By choosing **Beszel + Uptime Kuma**, the entire monitoring stack runs quietly using less than **8% of the instance's total RAM**.

---

## The Power of a Centralized System: What I Gained

Before this setup, monitoring meant manually SSHing into servers after discovering an issue, running `docker ps` and `htop`, and guessing when a crash actually occurred.

Centralizing everything into this single hub completely changed the workflow:

### 1. One Unified View for All Nodes
Beszel uses an agent-hub architecture. By deploying the lightweight `beszel-agent` Docker container (or binary) to other servers, homelabs, or cloud instances, every machine reports back into this single Oracle dashboard. I can see CPU temperature, disk fill rates, and Docker memory leaks across multiple servers from one page.

### 2. Immediate Root-Cause Diagnosis
When an alert fires, the two tools work in tandem:
- **Uptime Kuma alerts me:** *"Portfolio API is DOWN (HTTP 502)"*.
- **Beszel provides the answer:** I switch to the Beszel tab and instantly see that a memory-heavy process spiked RAM to 100%, causing the kernel to kill the container. No guessing, no digging through raw systemd logs.

### 3. Proof of Reliability with a Public Status Page
Uptime Kuma provides a clean, public status dashboard at `https://status.soumyasitak.dev`. I can show real-time 99.9% uptime badges and response times for my portfolio, APIs, and DNS servers.

---

## How I Built It Step-by-Step

### 1. The Container Stack (`docker-compose.yml`)

Both tools run on an internal loopback (`127.0.0.1`), meaning neither service is bound to public IP ports:

```yaml
services:
  uptime-kuma:
    image: louislam/uptime-kuma:1
    container_name: uptime-kuma
    restart: unless-stopped
    ports:
      - "127.0.0.1:3001:3001"
    volumes:
      - ./uptime-kuma-data:/app/data

  beszel:
    image: henrygd/beszel:latest
    container_name: beszel
    restart: unless-stopped
    environment:
      APP_URL: https://metrics.soumyasitak.dev
    ports:
      - "127.0.0.1:8090:8090"
    volumes:
      - ./beszel_data:/beszel_data
      - ./beszel_socket:/beszel_socket

  beszel-agent:
    image: henrygd/beszel-agent:latest
    container_name: beszel-agent
    restart: unless-stopped
    network_mode: host
    volumes:
      - ./beszel_agent_data:/var/lib/beszel-agent
      - ./beszel_socket:/beszel_socket
      - /var/run/docker.sock:/var/run/docker.sock:ro
    environment:
      LISTEN: /beszel_socket/beszel.sock
      HUB_URL: http://localhost:8090
      TOKEN: "<YOUR_SYSTEM_TOKEN>"
      KEY: "ssh-ed25519 <YOUR_PUBLIC_KEY>"
```

The agent communicates with the hub directly through a **shared UNIX socket** (`/beszel_socket/beszel.sock`), avoiding network latency and port collisions.

---

### 2. Zero Open Ports with Cloudflare Tunnel

Instead of exposing ports `3001` and `8090` through Oracle's VCN Security Lists and running Nginx with manual SSL renewals, I deployed **Cloudflare Tunnel (`cloudflared`)** directly on the VM:

```bash
# Install cloudflared as a systemd service
sudo cloudflared service install <TUNNEL_TOKEN>
```

In the Cloudflare Zero Trust dashboard, I published two hostnames:
- `status.soumyasitak.dev` ──► `http://localhost:3001` (Public)
- `metrics.soumyasitak.dev` ──► `http://localhost:8090` (Private)

### 3. Securing the Metrics with Cloudflare Access

Because system metrics reveal internal container names, disk usage, and host details, `metrics.soumyasitak.dev` shouldn't be publicly visible.

Using **Cloudflare Zero Trust Access**, I locked the domain behind an authentication wall:
- **Rule Type:** Allow
- **Selector:** Email address matching my personal Gmail
- **Authentication:** Free 6-digit One-Time PIN (OTP) sent on login

No complex VPN setup or self-hosted OpenVPN daemon was needed. Any browser on my laptop or phone can securely access the internal dashboard with a quick email confirmation.

---

## Conclusion

You don't need a massive AWS bill or an elaborate Kubernetes-grade Prometheus cluster to run high-quality monitoring.

With an **Oracle Always Free instance**, **Beszel**, **Uptime Kuma**, and **Cloudflare Tunnels**, you get:
- Real-time host and Docker resource graphing.
- Synthetic uptime checks and instant push alerts.
- A public, professional status page.
- Zero inbound firewall holes and bank-grade email OTP authentication.
- **Total monthly cost: USD 0.00.** Total RAM usage: under 80 MB.

