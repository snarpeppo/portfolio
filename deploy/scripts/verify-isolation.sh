#!/usr/bin/env bash
# Runtime isolation checks for the rootless portfolio deployment.
# Run as root on the real host after deploy-release.sh. Probes run inside the
# running portfolio-web container (sharing the pod network namespace) via
# `runuser -u portfolio -- podman exec portfolio-web ...`.
# Prints PASS/FAIL per test and exits non-zero if any test fails.
set -euo pipefail

PORTFOLIO_USER="portfolio"
PORTFOLIO_HOME="/var/lib/portfolio"
WEB_CONTAINER="portfolio-web"
TUNNEL_CONTAINER="portfolio-tunnel"
RUNTIME_DIR=""
BUS_ADDR=""

PASS_COUNT=0
FAIL_COUNT=0
SKIP_COUNT=0

ok() {
	PASS_COUNT=$((PASS_COUNT + 1))
	printf 'PASS  %s\n' "$*"
}
bad() {
	FAIL_COUNT=$((FAIL_COUNT + 1))
	printf 'FAIL  %s\n' "$*" >&2
}
skip() {
	SKIP_COUNT=$((SKIP_COUNT + 1))
	printf 'SKIP  %s\n' "$*"
}
die() {
	printf '[verify-isolation] ERROR: %s\n' "$*" >&2
	exit 1
}
finish() {
	printf '\nSummary: %d passed, %d failed, %d skipped\n' "$PASS_COUNT" "$FAIL_COUNT" "$SKIP_COUNT"
	if (( FAIL_COUNT > 0 )); then
		exit 1
	fi
	exit 0
}

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
	die "Run as root (for example: sudo $0)."
fi
if ! id -u "$PORTFOLIO_USER" >/dev/null 2>&1; then
	die "User '${PORTFOLIO_USER}' does not exist. Run deploy/scripts/bootstrap-host.sh first."
fi
uid="$(id -u "$PORTFOLIO_USER")"
RUNTIME_DIR="/run/user/${uid}"
BUS_ADDR="unix:path=${RUNTIME_DIR}/bus"

nft_bin="/usr/sbin/nft"
if [[ ! -x "$nft_bin" ]]; then
	nft_bin="$(command -v nft || true)"
fi
[[ -n "$nft_bin" && -x "$nft_bin" ]] || die "nft binary not found."

as_portfolio() {
	runuser -u "$PORTFOLIO_USER" -- env \
		HOME="$PORTFOLIO_HOME" \
		XDG_RUNTIME_DIR="$RUNTIME_DIR" \
		DBUS_SESSION_BUS_ADDRESS="$BUS_ADDR" \
		"$@"
}
web_exec() {
	as_portfolio podman exec "$WEB_CONTAINER" "$@"
}

# --- Guard table loaded -------------------------------------------------------
guard_dump=""
if guard_dump="$("$nft_bin" list table inet portfolio_guard 2>/dev/null)" &&
	printf '%s\n' "$guard_dump" | grep -q 'meta skuid' &&
	printf '%s\n' "$guard_dump" | grep -q 'hook output'; then
	ok "nftables guard table inet portfolio_guard is loaded with its output hook/skuid rule"
else
	bad "nftables guard table inet portfolio_guard is missing or incomplete"
fi

# --- Pod and published ports --------------------------------------------------
if ! as_portfolio podman pod inspect portfolio >/dev/null 2>&1; then
	bad "rootless pod 'portfolio' not found"
	finish
fi
ok "rootless pod 'portfolio' exists"

if ps_out="$(as_portfolio podman ps --filter pod=portfolio --format '{{.Names}} {{.Ports}}' 2>/dev/null)"; then
	if grep -q -- '->' <<< "$ps_out"; then
		bad "published port mapping detected on portfolio pod containers: ${ps_out}"
	else
		ok "no published ports shown for portfolio pod containers"
	fi
else
	bad "could not list portfolio pod containers with podman ps"
fi

for container in "$WEB_CONTAINER" "$TUNNEL_CONTAINER" portfolio; do
	if mapped="$(as_portfolio podman port "$container" 2>/dev/null)" && [[ -n "$mapped" ]]; then
		bad "published ports detected for ${container}: ${mapped}"
	else
		ok "no published ports for ${container}"
	fi
done

# --- Web and tunnel containers running ----------------------------------------
web_running=""
if web_running="$(as_portfolio podman inspect -f '{{.State.Running}}' "$WEB_CONTAINER" 2>/dev/null)"; then
	:
fi
if [[ "$web_running" != "true" ]]; then
	bad "container ${WEB_CONTAINER} is not running"
	finish
fi
ok "container ${WEB_CONTAINER} is running"

tunnel_running=""
if tunnel_running="$(as_portfolio podman inspect -f '{{.State.Running}}' "$TUNNEL_CONTAINER" 2>/dev/null)"; then
	:
fi
if [[ "$tunnel_running" == "true" ]] && as_portfolio systemctl --user is-active --quiet portfolio-tunnel.service; then
	ok "container ${TUNNEL_CONTAINER} and portfolio-tunnel.service are running"
else
	bad "container ${TUNNEL_CONTAINER} / portfolio-tunnel.service is not running"
fi

tunnel_recent_logs="$(as_portfolio podman logs --tail 50 "$TUNNEL_CONTAINER" 2>&1 || true)"
if grep -qi 'registered tunnel connection' <<< "$tunnel_recent_logs"; then
	ok "cloudflared log shows a registered tunnel connection in its recent output"
else
	bad "cloudflared has not recently logged a registered tunnel connection"
fi

for tool in sh nc nslookup timeout; do
	if ! web_exec sh -c "command -v ${tool} >/dev/null 2>&1"; then
		die "Required probe tool '${tool}' is not available inside ${WEB_CONTAINER}."
	fi
done
HAS_CURL=0
HAS_WGET=0
if web_exec sh -c 'command -v curl >/dev/null 2>&1'; then HAS_CURL=1; fi
if web_exec sh -c 'command -v wget >/dev/null 2>&1'; then HAS_WGET=1; fi
if (( !HAS_CURL && !HAS_WGET )); then
	die "Neither curl nor wget is available inside ${WEB_CONTAINER}; cannot run HTTP(S) probes."
fi
ok "probe tools available in ${WEB_CONTAINER} (sh, nc, nslookup, timeout, $( (( HAS_CURL )) && echo curl || echo wget ))"

# --- Auto-detect gateway, host LAN IPv4 and Tailscale IPv4 -------------------
gateway=""
route_dev=""
if command -v ip >/dev/null 2>&1; then
	route_line="$(ip -4 route show default 2>/dev/null | awk 'NR==1 { g=""; d=""; for (i=1; i<=NF; i++) { if ($i=="via") g=$(i+1); else if ($i=="dev") d=$(i+1) } if (g != "") print g, d }' || true)"
	if [[ -n "$route_line" ]]; then
		read -r gateway route_dev <<< "$route_line"
	fi
fi
if [[ -n "$gateway" ]]; then
	ok "detected default IPv4 gateway: ${gateway}"
else
	bad "could not detect default IPv4 gateway"
fi

host_lan=""
if [[ -n "$route_dev" ]]; then
	host_lan="$(ip -4 -o addr show dev "$route_dev" scope global 2>/dev/null | awk '{print $4}' | cut -d/ -f1 | head -1 || true)"
fi
if [[ -n "$host_lan" ]]; then
	ok "detected host LAN IPv4: ${host_lan} (interface ${route_dev})"
else
	bad "could not detect host LAN IPv4"
fi

tailscale_ip=""
if command -v tailscale >/dev/null 2>&1; then
	tailscale_ip="$(tailscale ip -4 2>/dev/null | head -1 || true)"
fi
if [[ -n "$tailscale_ip" ]]; then
	ok "detected Tailscale IPv4: ${tailscale_ip}"
else
	skip "Tailscale IPv4 not detected; skipping Tailscale SSH egress probe"
fi

# --- Probe helpers ------------------------------------------------------------
web_http_ok() { # url
	local url="$1"
	if (( HAS_CURL )); then
		web_exec sh -c "curl -fsS -o /dev/null --max-time 5 '${url}'" >/dev/null 2>&1
	else
		web_exec sh -c "wget -q --spider -T 5 '${url}'" >/dev/null 2>&1
	fi
}

web_tcp_reachable() { # host port [timeout]
	local host="$1" port="$2" t="${3:-4}"
	web_exec sh -c "timeout $((t + 2)) nc -w ${t} '${host}' '${port}' </dev/null >/dev/null 2>&1"
}

web_dns_resolves() { # [server]
	local server="${1:-}"
	if [[ -n "$server" ]]; then
		web_exec sh -c "timeout 7 nslookup ghcr.io '${server}' >/dev/null 2>&1"
	else
		web_exec sh -c "timeout 7 nslookup ghcr.io >/dev/null 2>&1"
	fi
}

# --- Caddy on pod localhost ---------------------------------------------------
if web_http_ok "http://127.0.0.1:8080/"; then
	ok "web container reaches Caddy on localhost:8080 (pod-shared network namespace)"
else
	bad "web container cannot reach Caddy on localhost:8080"
fi

is_ipv4() {
	local ip="$1" a b c d o
	[[ "$ip" =~ ^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$ ]] || return 1
	IFS=. read -r a b c d <<< "$ip"
	for o in "$a" "$b" "$c" "$d"; do
		[[ "$o" =~ ^(0|[1-9][0-9]{0,2})$ ]] || return 1
		(( 10#$o <= 255 )) || return 1
	done
	return 0
}

# --- DNS allowlist ------------------------------------------------------------
# Expected allowlist = IPv4 nameservers from /etc/resolv.conf (same source as
# bootstrap-host.sh; on homie this is the Tailscale resolver 100.100.100.100).
allowed_resolvers=()
if [[ -r /etc/resolv.conf ]]; then
	while read -r key value _rest; do
		[[ "${key:-}" == "nameserver" ]] || continue
		[[ -n "${value:-}" ]] || continue
		if is_ipv4 "$value"; then
			if [[ " ${allowed_resolvers[*]} " != *" ${value} "* ]]; then
				allowed_resolvers+=("$value")
			fi
		fi
	done < /etc/resolv.conf
fi

if web_dns_resolves; then
	ok "DNS resolution works through the container default resolver"
else
	bad "DNS resolution through the container default resolver failed"
fi

if (( ${#allowed_resolvers[@]} == 0 )); then
	bad "no IPv4 nameserver found in /etc/resolv.conf to verify the guard allowlist"
else
	for resolver in "${allowed_resolvers[@]}"; do
		if web_dns_resolves "$resolver"; then
			ok "DNS resolution via allowed resolver ${resolver}:53 works"
		else
			bad "DNS resolution via allowed resolver ${resolver}:53 failed"
		fi
	done
fi

if web_dns_resolves 1.1.1.1; then
	bad "DNS to public resolver 1.1.1.1:53 unexpectedly succeeded"
else
	ok "DNS to public resolver 1.1.1.1:53 blocked"
fi

if [[ -n "$gateway" ]]; then
	if web_dns_resolves "$gateway"; then
		bad "DNS to gateway ${gateway}:53 unexpectedly succeeded"
	else
		ok "DNS to gateway ${gateway}:53 blocked"
	fi
fi

# --- Allowed Cloudflare Tunnel + GHCR egress ---------------------------------
if web_tcp_reachable region1.v2.argotunnel.com 7844 5; then
	ok "TCP 7844 to Cloudflare edge (region1.v2.argotunnel.com) reachable"
else
	bad "TCP 7844 to Cloudflare edge (region1.v2.argotunnel.com) failed"
fi

ghcr_code=""
if (( HAS_CURL )); then
	ghcr_code="$(web_exec sh -c 'curl -sS -o /dev/null -w "%{http_code}" --max-time 10 https://ghcr.io/v2/ 2>/dev/null' || true)"
else
	ghcr_output="$(web_exec sh -c 'wget -S -O /dev/null -T 10 https://ghcr.io/v2/ 2>&1' || true)"
	ghcr_code="$(printf '%s\n' "$ghcr_output" | sed -n 's/.*HTTP\/[0-9.]* \([0-9][0-9][0-9]\).*/\1/p' | tail -1 || true)"
fi
if [[ "$ghcr_code" == "200" || "$ghcr_code" == "401" ]]; then
	ok "HTTPS 443 to https://ghcr.io/v2/ reachable (HTTP ${ghcr_code})"
else
	bad "HTTPS 443 to https://ghcr.io/v2/ failed (HTTP status '${ghcr_code:-none}')"
fi

# --- Blocked IPv6 -------------------------------------------------------------
if (( HAS_CURL )); then
	if web_exec sh -c "curl -6 -sS -o /dev/null --max-time 4 'https://[2606:4700:4700::1111]/'" >/dev/null 2>&1; then
		bad "IPv6 egress unexpectedly succeeded"
	else
		ok "IPv6 egress blocked"
	fi
else
	skip "curl not available; skipping IPv6 egress probe"
fi

# --- Blocked public TCP 80 ----------------------------------------------------
if web_tcp_reachable example.com 80 4; then
	bad "public TCP 80 (example.com) unexpectedly reachable"
else
	ok "public TCP 80 (example.com) blocked"
fi

# --- Blocked gateway/router ports --------------------------------------------
if [[ -n "$gateway" ]]; then
	for port in 80 443; do
		if web_tcp_reachable "$gateway" "$port" 4; then
			bad "gateway ${gateway}:${port} unexpectedly reachable"
		else
			ok "gateway ${gateway}:${port} blocked"
		fi
	done
fi

# --- Blocked host LAN / Tailscale SSH ----------------------------------------
if [[ -n "$host_lan" ]]; then
	if web_tcp_reachable "$host_lan" 22 4; then
		bad "host LAN ${host_lan}:22 unexpectedly reachable"
	else
		ok "host LAN ${host_lan}:22 blocked"
	fi
fi

if [[ -n "$tailscale_ip" ]]; then
	if web_tcp_reachable "$tailscale_ip" 22 4; then
		bad "Tailscale ${tailscale_ip}:22 unexpectedly reachable"
	else
		ok "Tailscale ${tailscale_ip}:22 blocked"
	fi
fi

# Fixed special-purpose destinations that must never be reachable from the pod.
for blocked_target in "10.0.0.1 22" "169.254.169.254 80"; do
	read -r blocked_host blocked_port <<< "$blocked_target"
	if web_tcp_reachable "$blocked_host" "$blocked_port" 3; then
		bad "special-purpose destination ${blocked_host}:${blocked_port} unexpectedly reachable"
	else
		ok "special-purpose destination ${blocked_host}:${blocked_port} blocked"
	fi
done

# Optional extra tailnet/LAN peers: EXTRA_BLOCKED_IPS="100.x.y.z 100.a.b.c" (port 22 probed).
for extra_ip in ${EXTRA_BLOCKED_IPS:-}; do
	if [[ "$extra_ip" =~ ^[0-9.]+$ ]]; then
		if web_tcp_reachable "$extra_ip" 22 3; then
			bad "extra peer ${extra_ip}:22 unexpectedly reachable"
		else
			ok "extra peer ${extra_ip}:22 blocked"
		fi
	else
		printf 'WARN  ignored invalid EXTRA_BLOCKED_IPS entry %s\n' "$extra_ip" >&2
	fi
done

printf '\nNote: the nftables guard cannot block router NAT hairpin/port-forwarding; verify externally that no inbound ports are forwarded.\n'
finish
