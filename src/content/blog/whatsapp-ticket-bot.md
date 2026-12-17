---
title: "Turning Messy WhatsApp Chats into Clean Support Tickets"
description: "How I built WhatsApp Ticket Bot using Node.js, AI summarization, and Docker to turn group chat bug reports into structured email tickets."
pubDate: 2026-12-15
category: "Software"
tags: ["nodejs", "whatsapp", "ai", "docker", "automation"]
cover: "/images/blog-whatsapp-bot.svg"
---

If your team or customers report issues in WhatsApp groups, you already know the problem: bug reports get buried under *"ok"*, *"thanks"*, and unrelated chatter, screenshots lack context, and someone has to manually copy-paste everything into an email or ticketing tool.

To fix that, I built **[WhatsApp Ticket Bot](https://github.com/soumya-sitak/WhatsApp-ticket-bot)**—a Node.js bot that watches configured WhatsApp groups and turns `/raise` commands into clean, AI-summarized email tickets.

---

## How It Works (In 4 Simple Steps)

1. **Trigger a ticket right inside WhatsApp**
   Anyone in a monitored group can:
   - **Reply** to an issue message with `/raise` (or `raise`, `/ticket`, `!ticket`)
   - Add context with `/raise <note>` while replying
   - Send `/raise <issue description>` directly
   - Even **edit** an older message to start with `/raise`

2. **Gather the real context (without the noise)**
   The bot keeps a rolling in-memory history of up to 50 messages per group. When a ticket is raised, it grabs the reported message, any attached image or document, and the preceding messages for background.

3. **Summarize with AI (with a safe fallback)**
   The bot sends the reported message, the raiser's note, and the recent chat context to an OpenAI-compatible AI endpoint. The AI returns structured JSON with:
   - A short, clear **ticket subject** (under 75 characters)
   - A clean **professional summary** fixing typos and informal phrasing
   - **Relevant context indexes**—automatically ignoring filler messages like *"noted"*, *"sure"*, or *"will do"*

   If the AI service is offline or times out, the bot doesn't break—it falls back to sending the raw message text.

4. **Send a structured HTML email ticket**
   Using **Nodemailer**, the bot emails a formatted HTML ticket containing the AI summary, the raiser's note, only the relevant conversation snippets, the original message, and any downloaded WhatsApp attachment—then replies with **`🎟️ Ticket Raised`** in the group.

---

## Built for Multiple Accounts with Docker

One real-world requirement was supporting multiple WhatsApp numbers (for example, separate `support`, `govt-support`, and `enterprise` lines).

Instead of mixing sessions together, the Docker Compose setup runs **one isolated container per WhatsApp number**:
- Each container has its own persistent **WhatsApp session volume** and browser cache (you link each one once via QR code).
- Each account has its own monitored `WHATSAPP_GROUPS` list and `MAIL_TO` email recipient.
- Each instance exposes a lightweight `/health` HTTP endpoint on its own port (`3001`–`3003`) for Docker health checks.

---

## Engineering Details That Mattered

- **No duplicate tickets:** Expiring TTL maps (`MESSAGE_DEDUP_TTL_MS`, `EDIT_DEBOUNCE_TTL_MS`, and `RAISED_TICKET_TTL_MS`) stop the bot from firing twice on retried events or repeated message edits.
- **Media & quote recovery:** WhatsApp Web sometimes fails to hydrate quoted messages or media on older messages, so the bot includes a stanza lookup fallback (`findQuotedMsgFromWA`) and filters out accidental raw Base64 strings from message bodies.
- **Zero-crash resilience:** Reconnection handling, a WhatsApp sync watchdog, and graceful `SIGINT`/`SIGTERM` shutdowns keep the containers reliable over long runs.

---

## Tech Stack

- **Runtime:** Node.js
- **WhatsApp Integration:** `whatsapp-web.js` + `qrcode-terminal`
- **Email:** `nodemailer` (SMTP)
- **AI:** Any OpenAI-compatible `/v1/chat/completions` API
- **Deployment:** Docker & Docker Compose

Check out the full source code and setup guide on GitHub: **[soumya-sitak/WhatsApp-ticket-bot](https://github.com/soumya-sitak/WhatsApp-ticket-bot)**.
