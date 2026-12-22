---
title: "Self-Hosting a Free WireGuard VPN + Private DNS on Oracle Cloud"
description: "How I added a lightweight WireGuard VPN to my Oracle Cloud Always Free VM, fixed the classic iptables FORWARD gotcha, and routed all DNS through my own Technitium DNS server."
pubDate: 2026-12-22
category: "Software"
tags: ["wireguard", "vpn", "oracle-cloud", "self-hosted", "dns", "networking", "linux"]
cover: "/images/blog-technitium-dns.jpg"
---

I already run my self-hosted **Technitium DNS** server, **Beszel**, and **Uptime Kuma** on an **Oracle Cloud Always Free** VM (`VM.Standard.E2.1.Micro`, 1 OCPU, 1 GB RAM in `ap-hyderabad-1`). Adding a personal **WireGuard VPN** on top of the exact same VM costs **\$0** extra — Oracle includes **10 TB/month** of outbound transfer on Always Free — and lets me use my own ad-blocking DNS everywhere I go.

Here is the exact setup, the one Oracle Cloud firewall gotcha that trips almost everyone up, and how to make everything survive a reboot.

---

## 1. Open UDP Port 51820 in Oracle Cloud

In **OCI Console → Networking → Virtual Cloud Networks → Security Lists → Default Security List**, add an ingress rule:

- **Source CIDR:** `0.0.0.0/0`
- **IP Protocol:** `UDP`
- **Destination Port Range:** `51820`

---

## 2. Install WireGuard & Enable IP Forwarding

SSH into the VM and install WireGuard + `qrencode`:

```bash
sudo apt update && sudo apt install -y wireguard qrencode

sudo iptables -I INPUT 1 -p udp --dport 51820 -j ACCEPT
echo "net.ipv4.ip_forward=1" | sudo tee /etc/sysctl.d/99-wireguard.conf
sudo sysctl --system
```

---

## 3. Generate Keys & Create `/etc/wireguard/wg0.conf`

Generate the server and client keypairs:

```bash
umask 077
wg genkey | sudo tee /etc/wireguard/server_private.key | wg pubkey | sudo tee /etc/wireguard/server_public.key
wg genkey | tee client_private.key | wg pubkey > client_public.key
```

Now auto-fill `/etc/wireguard/wg0.conf` (auto-detecting the primary network interface):

```bash
IFACE=$(ip route | awk '/default/ {print $5; exit}')
SERVER_PRIV=$(sudo cat /etc/wireguard/server_private.key)
CLIENT_PUB=$(cat client_public.key)

sudo tee /etc/wireguard/wg0.conf > /dev/null <<EOF
[Interface]
Address = 10.8.0.1/24
ListenPort = 51820
PrivateKey = $SERVER_PRIV
PostUp = iptables -t nat -A POSTROUTING -o $IFACE -j MASQUERADE; iptables -I FORWARD 1 -i wg0 -j ACCEPT; iptables -I FORWARD 1 -o wg0 -j ACCEPT
PostDown = iptables -t nat -D POSTROUTING -o $IFACE -j MASQUERADE; iptables -D FORWARD -i wg0 -j ACCEPT; iptables -D FORWARD -o wg0 -j ACCEPT

[Peer]
PublicKey = $CLIENT_PUB
AllowedIPs = 10.8.0.2/32
EOF

sudo chmod 600 /etc/wireguard/wg0.conf
sudo systemctl enable --now wg-quick@wg0
```

> **The Oracle Cloud Gotcha:** Using `-A FORWARD` (append) instead of `-I FORWARD 1` (insert at top) results in a successful handshake with **zero internet connectivity**, because Oracle's default Ubuntu `iptables` `FORWARD` chain has a `REJECT` rule above appended rules.

---

## 4. Route VPN DNS Through Technitium DNS

Allow DNS (TCP/UDP port `53`) on the `wg0` interface and persist the rules:

```bash
sudo iptables -I INPUT 1 -i wg0 -p udp --dport 53 -j ACCEPT
sudo iptables -I INPUT 1 -i wg0 -p tcp --dport 53 -j ACCEPT
sudo netfilter-persistent save
```

Then generate the phone profile pointing `DNS` to `10.8.0.1`:

```bash
SERVER_PUB=$(sudo cat /etc/wireguard/server_public.key)
CLIENT_PRIV=$(cat client_private.key)

cat > phone.conf <<EOF
[Interface]
PrivateKey = $CLIENT_PRIV
Address = 10.8.0.2/32
DNS = 10.8.0.1

[Peer]
PublicKey = $SERVER_PUB
Endpoint = <YOUR_VM_PUBLIC_IP>:51820
AllowedIPs = 0.0.0.0/0
PersistentKeepalive = 25
EOF

qrencode -t ansiutf8 < phone.conf
```

Scan the QR code in the **WireGuard** mobile app and toggle the tunnel on.

---

## 5. Verify Everything Works

- **Tunnel handshake:** Run `sudo wg show` on the VM and verify a recent `latest handshake` and increasing transfer bytes.
- **Public exit IP:** Visit `https://ifconfig.me` on your phone — it should show your Oracle VM's public IP.
- **Private DNS:** Open Technitium DNS **Query Logs** and browse to any site — you should see queries arriving from `10.8.0.2`.
- **Reboot safety:** All Docker containers (`beszel`, `beszel-agent`, `uptime-kuma`) use `restart: unless-stopped`, `docker` is enabled on boot, and `wg-quick@wg0` is enabled via `systemd`.
