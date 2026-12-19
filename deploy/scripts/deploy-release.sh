#!/usr/bin/env bash
# Deploy a released, digest-pinned portfolio image into the rootless Podman
# Quadlet pod. Run as root from a checkout/bundle containing deploy/.
# Usage: deploy-release.sh <image@sha256:64hex>
# No Cloudflare token is read, printed, or passed on the command line.
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
DEPLOY_DIR="$(cd -- "${SCRIPT_DIR}/.." && pwd)"
QUADLET_SRC="${DEPLOY_DIR}/quadlet"
QUADLET_DST="/var/lib/portfolio/.config/containers/systemd"

PORTFOLIO_USER="portfolio"
PORTFOLIO_HOME="/var/lib/portfolio"
# Strict digest-pinned image reference (lowercase OCI repository + sha256 digest).
IMAGE_RE='^[a-z0-9]+([._-][a-z0-9]+)*(:[0-9]+)?(/[a-z0-9]+([._-][a-z0-9]+)*)*@sha256:[0-9a-f]{64}$'

log() { printf '[deploy-release] %s\n' "$*"; }
die() { printf '[deploy-release] ERROR: %s\n' "$*" >&2; exit 1; }
usage() {
	cat <<'USAGE'
Usage: deploy-release.sh <image@sha256:64hex>

Example:
  deploy-release.sh ghcr.io/snarpeppo/portfolio@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
USAGE
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
	usage
	exit 0
fi
if [[ $# -ne 1 ]]; then
	usage >&2
	exit 2
fi

image_ref="$1"
if [[ ! "$image_ref" =~ $IMAGE_RE ]]; then
	die "Invalid image reference '${image_ref}'. Expected <image>@sha256:<64 lowercase hex> (no tag, no whitespace)."
fi

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
	die "Run as root (for example: sudo $0 <image@sha256:...>)."
fi

for file in portfolio.pod portfolio-web.container portfolio-tunnel.container; do
	[[ -f "${QUADLET_SRC}/${file}" ]] || die "Missing Quadlet source file: ${QUADLET_SRC}/${file}"
done

if ! id -u "$PORTFOLIO_USER" >/dev/null 2>&1; then
	die "User '${PORTFOLIO_USER}' does not exist. Run deploy/scripts/bootstrap-host.sh first."
fi
uid="$(id -u "$PORTFOLIO_USER")"
gid="$(id -g "$PORTFOLIO_USER")"
group_name="$(id -gn "$PORTFOLIO_USER")"

if ! systemctl is-active --quiet portfolio-guard.service; then
	die "portfolio-guard.service is not active. Run deploy/scripts/bootstrap-host.sh first."
fi
nft_bin="/usr/sbin/nft"
if [[ ! -x "$nft_bin" ]]; then
	nft_bin="$(command -v nft || true)"
fi
[[ -n "$nft_bin" && -x "$nft_bin" ]] || die "nft binary not found."
if ! "$nft_bin" list table inet portfolio_guard >/dev/null 2>&1; then
	die "nftables table inet portfolio_guard is not loaded. Run deploy/scripts/bootstrap-host.sh first."
fi

runtime_dir="/run/user/${uid}"
bus_addr="unix:path=${runtime_dir}/bus"
as_portfolio() {
	runuser -u "$PORTFOLIO_USER" -- env \
		HOME="$PORTFOLIO_HOME" \
		XDG_RUNTIME_DIR="$runtime_dir" \
		DBUS_SESSION_BUS_ADDRESS="$bus_addr" \
		"$@"
}

if [[ ! -S "${runtime_dir}/bus" ]]; then
	log "Starting user systemd manager for ${PORTFOLIO_USER}"
	systemctl start "user@${uid}.service" 2>/dev/null || true
	for _ in $(seq 1 25); do
		[[ -S "${runtime_dir}/bus" ]] && break
		sleep 0.2
	done
fi
[[ -S "${runtime_dir}/bus" ]] ||
	die "User systemd bus not found at ${runtime_dir}/bus. Run: loginctl enable-linger ${PORTFOLIO_USER} && systemctl start user@${uid}.service"

# Verify the Podman secret exists for portfolio without ever reading its value.
if ! as_portfolio podman secret inspect cloudflared_token >/dev/null 2>&1; then
	{
		printf '[deploy-release] ERROR: Podman secret "cloudflared_token" is missing for user "%s".\n' "$PORTFOLIO_USER"
		printf 'Create it interactively (token is read from stdin and never appears in argv/history):\n\n'
		printf "  read -rsp 'Cloudflare tunnel token: ' CF_TOKEN; echo\n"
		printf "  printf '%%s' \"\$CF_TOKEN\" | runuser -u %s -- env HOME=%s XDG_RUNTIME_DIR=%s DBUS_SESSION_BUS_ADDRESS=%s podman secret create cloudflared_token -\n" \
			"$PORTFOLIO_USER" "$PORTFOLIO_HOME" "$runtime_dir" "$bus_addr"
		printf '  unset CF_TOKEN\n'
	} >&2
	exit 1
fi

# Extract and validate the pinned tunnel image from its Quadlet unit.
tunnel_image_count="$(grep -c '^Image=' "${QUADLET_SRC}/portfolio-tunnel.container" || true)"
[[ "$tunnel_image_count" -eq 1 ]] || die "Expected exactly one Image= line in portfolio-tunnel.container."
tunnel_image="$(sed -n 's/^Image=//p' "${QUADLET_SRC}/portfolio-tunnel.container")"
if [[ ! "$tunnel_image" =~ $IMAGE_RE ]]; then
	die "Tunnel image in portfolio-tunnel.container is not a valid digest-pinned reference: ${tunnel_image}"
fi

web_image_count="$(grep -c '^Image=' "${QUADLET_SRC}/portfolio-web.container" || true)"
[[ "$web_image_count" -eq 1 ]] || die "Expected exactly one Image= line in portfolio-web.container."

tmp_web="$(mktemp)"
cleanup() {
	rm -f "$tmp_web"
}
trap cleanup EXIT

sed "s|^Image=.*|Image=${image_ref}|" "${QUADLET_SRC}/portfolio-web.container" > "$tmp_web"
grep -qxF "Image=${image_ref}" "$tmp_web" || die "Failed to render web Quadlet with the requested image digest."

# Pull both images BEFORE touching the installed units: a failed pull must leave
# the previous working release on disk unchanged. Pull as portfolio so the local
# image store is the rootless user store.
log "Pulling web image: ${image_ref}"
if ! as_portfolio podman pull "$image_ref"; then
	die "Failed to pull web image '${image_ref}' as ${PORTFOLIO_USER}. Installed units were not changed."
fi
log "Pulling tunnel image: ${tunnel_image}"
if ! as_portfolio podman pull "$tunnel_image"; then
	die "Failed to pull tunnel image '${tunnel_image}' as ${PORTFOLIO_USER}. Installed units were not changed."
fi

# Install the three Quadlet files, owned by portfolio, mode 0644.
install -d -o "$uid" -g "$gid" -m 0750 "$QUADLET_DST"
install -o "$uid" -g "$gid" -m 0644 "${QUADLET_SRC}/portfolio.pod" "${QUADLET_DST}/portfolio.pod"
install -o "$uid" -g "$gid" -m 0644 "$tmp_web" "${QUADLET_DST}/portfolio-web.container"
install -o "$uid" -g "$gid" -m 0644 "${QUADLET_SRC}/portfolio-tunnel.container" "${QUADLET_DST}/portfolio-tunnel.container"
log "Installed Quadlet files into ${QUADLET_DST} (owner ${PORTFOLIO_USER}:${group_name}, mode 0644)."

# Only accept a tunnel connection registered by THIS restart. Quadlet may
# recreate the container on start (fresh log file), while a plain restart keeps
# old logs: a timestamp filter handles both cases.
tunnel_since="$(date -u +%Y-%m-%dT%H:%M:%S.%NZ)"

log "Reloading user systemd units and restarting services"
as_portfolio systemctl --user daemon-reload
as_portfolio systemctl --user start portfolio-pod.service
as_portfolio systemctl --user restart portfolio-web.service
as_portfolio systemctl --user restart portfolio-tunnel.service

log "Service status"
as_portfolio systemctl --user --no-pager --full status \
	portfolio-pod.service portfolio-web.service portfolio-tunnel.service || true

for unit in portfolio-pod.service portfolio-web.service portfolio-tunnel.service; do
	if ! as_portfolio systemctl --user is-active --quiet "$unit"; then
		die "Unit ${unit} is not active after deployment."
	fi
done

# Readiness: Caddy must answer inside the pod, and cloudflared must register a NEW
# connection after this restart. A crash-looping tunnel is not a successful deploy.
web_ready=0
for _ in $(seq 1 30); do
	if as_portfolio podman exec portfolio-web wget -q --spider http://127.0.0.1:8080/ >/dev/null 2>&1; then
		web_ready=1
		break
	fi
	sleep 1
done
[[ "$web_ready" -eq 1 ]] || die "portfolio-web did not become ready on pod localhost:8080 within 30s."

tunnel_ready=0
tunnel_new_logs=""
for _ in $(seq 1 30); do
	tunnel_new_logs="$(as_portfolio podman logs --since "$tunnel_since" portfolio-tunnel 2>&1 || true)"
	if grep -qi 'registered tunnel connection' <<< "$tunnel_new_logs"; then
		tunnel_ready=1
		break
	fi
	sleep 1
done
if [[ "$tunnel_ready" -ne 1 ]]; then
	printf '%s\n' "$tunnel_new_logs" | tail -n 20 >&2 || true
	die "portfolio-tunnel did not register a new Cloudflare connection within 30s. Check the tunnel token and 7844/443 egress; the web unit is deployed, the tunnel is not healthy."
fi

log "Deployment complete: portfolio-pod, portfolio-web and portfolio-tunnel are active; web is healthy and the tunnel registered a new connection."
