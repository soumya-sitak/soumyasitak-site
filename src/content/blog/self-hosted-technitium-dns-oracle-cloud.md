---
title: "Hosting My Own Encrypted Ad-Blocking DNS Server for Free on Oracle Cloud"
description: "How I set up Technitium DNS with DNS-over-TLS and DNS-over-HTTPS on an Oracle Cloud Always Free VM using my own domain."
pubDate: 2026-12-17
category: "Software"
tags: ["dns", "technitium", "oracle-cloud", "linux", "self-hosted", "privacy"]
cover: "/images/blog-technitium-dns.jpg"
---

Instead of relying on third-party DNS providers or paying monthly fees for managed ad-blocking DNS, I spun up my own private, encrypted DNS server at `dns.soumyasitak.dev`—running for **\$0/month** on Oracle Cloud's Always Free tier.

It now blocks ads and trackers system-wide on my Android phone (both Wi-Fi and 5G) as well as in desktop browsers, while keeping every DNS lookup encrypted.

---

## The Stack (All \$0/month)

- **Compute:** Oracle Cloud Always Free `VM.Standard.E2.1.Micro` (1 OCPU, 1 GB RAM, Ubuntu in `ap-hyderabad-1`) + a free **Reserved Public IP** so the address stays static.
- **DNS Server:** [Technitium DNS Server](https://technitium.com/dns/) (`v15.6.2`) — super lightweight (~28 MB RAM at idle) with a clean web dashboard and built-in DoT/DoH support.
- **Domain & SSL:** A grey-cloud (`DNS only`) `A` record for `dns.soumyasitak.dev` in Cloudflare + a free Let's Encrypt certificate via `certbot`, exported to `.pfx` with a deploy hook for automatic renewals.
- **Blocklist:** `HaGeZi - Multi PRO` for blocking ads, telemetry, and trackers without breaking everyday apps.

---

## Security First: Keeping Port 53 Closed

One of the biggest mistakes when hosting DNS on a public cloud VM is opening UDP/TCP port `53` to `0.0.0.0/0`. Public open resolvers get scanned within hours and abused for DNS amplification DDoS attacks.

Instead, I kept the firewall locked down:
- **Closed publicly:** Port `53` (plain DNS) and port `5380` (Technitium's HTTP admin dashboard).
- **Open publicly:** Only TCP `853` (**DNS-over-TLS**), TCP `443` (**DNS-over-HTTPS**), and TCP `80` (for Let's Encrypt certificate renewals) in both the OCI Security List and `iptables`.
- **Admin access:** Whenever I want to open Technitium's dashboard, I forward port `5380` securely over an SSH tunnel:
  ```bash
  ssh -i your-key.key -L 5380:127.0.0.1:5380 ubuntu@<VM_PUBLIC_IP>
  ```
  and visit `http://localhost:5380` locally.

---

## Setup Flow & Gotchas I Hit

1. **Assigning a Public IP & Running the Installer**
   If a VM launches without a public IP attached, cloud-init scripts won't have outbound internet at boot. Attaching a free **Reserved Public IP** in OCI (and checking `sudo systemctl status dns.service`—note that Technitium's service is `dns.service`, and its installer handles `systemd-resolved` automatically) gets everything running cleanly.

2. **Certbot `.pfx` Export + Auto-Renewal Hook**
   Technitium expects a `.pfx` TLS certificate for DoT/DoH. After issuing the certificate with `certbot certonly --standalone -d dns.soumyasitak.dev`, I converted `privkey.pem` and `fullchain.pem` into `/etc/dns/certs/dns.soumyasitak.dev.pfx` owned by `dns-server`, and added a Certbot deploy hook in `/etc/letsencrypt/renewal-hooks/deploy/technitium.sh` so renewals automatically regenerate the `.pfx` and restart `dns.service`.

3. **Fixing "No internet access" on Android Private DNS**
   Even after port `853` and TLS were live, Android initially reported *No internet access*. The culprit was Technitium's **Settings → Recursion** default: by default it restricts recursion to private networks (or an empty ACL), which refuses queries coming from a phone's public mobile/Wi-Fi IP. Switching it to **Allow Recursion** (safe because UDP/TCP `53` is closed and `853`/`443` require TCP handshakes) made Android connect immediately.

---

## Connecting Devices

- **Android (Private DNS):** Settings → Network & internet → Private DNS → `dns.soumyasitak.dev`
- **Desktop Browsers (DoH):** Secure DNS → Custom → `https://dns.soumyasitak.dev/dns-query`

Opening the Technitium dashboard right after showed live encrypted `Tls` queries flowing in and tracker domains being blocked automatically.
