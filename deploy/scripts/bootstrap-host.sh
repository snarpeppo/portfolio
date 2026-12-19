#!/usr/bin/env bash
# Host bootstrap for the no-VM rootless Podman portfolio deployment.
# Run as root on Debian/Ubuntu: installs packages, creates the dedicated `portfolio`
# user with a non-overlapping subuid/subgid range, installs the nftables egress
# guard (uid-scoped, dedicated table only), enables lingering and prepares the
# rootless Quadlet directory. Does not start containers, does not touch Docker or
# other firewall rules/services.
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "${SCRIPT_DIR}/../.." && pwd)"
GUARD_TEMPLATE="${REPO_ROOT}/deploy/nftables/portfolio-guard.nft.in"
GUARD_DIR="/etc/portfolio"
GUARD_FILE="${GUARD_DIR}/portfolio-guard.nft"
GUARD_UNIT="/etc/systemd/system/portfolio-guard.service"

PORTFOLIO_USER="portfolio"
PORTFOLIO_HOME="/var/lib/portfolio"
QUADLET_DIR="${PORTFOLIO_HOME}/.config/containers/systemd"
SUID_RANGE_COUNT=65536
SUID_MIN_START=100000

log() { printf '[bootstrap] %s\n' "$*"; }
warn() { printf '[bootstrap] WARN: %s\n' "$*" >&2; }
die() { printf '[bootstrap] ERROR: %s\n' "$*" >&2; exit 1; }

is_ipv4() {
	local ip="$1" a b c d o
	[[ "$ip" =~ ^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$ ]] || return 1
	IFS=. read -r a b c d <<< "$ip"
	for o in "$a" "$b" "$c" "$d"; do
		# Reject leading zeros (ambiguous octal in resolvers) and out-of-range octets.
		[[ "$o" =~ ^(0|[1-9][0-9]{0,2})$ ]] || return 1
		(( 10#$o <= 255 )) || return 1
	done
	return 0
}

add_unique() {
	local -n _arr="$1"
	local _val="$2" _item
	for _item in "${_arr[@]}"; do
		[[ "$_item" == "$_val" ]] && return 0
	done
	_arr+=("$_val")
}

subid_has_range() {
	local file="$1" user="$2" need="$3"
	[[ -r "$file" ]] || return 1
	awk -F: -v u="$user" -v need="$need" '
		$1 == u && $2 ~ /^[0-9]+$/ && $3 ~ /^[0-9]+$/ && ($3 + 0) >= need { found = 1 }
		END { exit(found ? 0 : 1) }
	' "$file"
}

compute_free_subid_range() {
	awk -F: '
		$2 ~ /^[0-9]+$/ && $3 ~ /^[0-9]+$/ && ($3 + 0) > 0 { print $2, $3 }
	' /etc/subuid /etc/subgid |
		LC_ALL=C sort -n -k1,1 |
		awk -v cand="$SUID_MIN_START" -v need="$SUID_RANGE_COUNT" '
			{
				s = $1 + 0; n = $2 + 0; e = s + n - 1
				if (e < cand) next
				if (cand + need - 1 < s) {
					print cand, cand + need - 1
					found = 1
					exit
				}
				if (e + 1 > cand) cand = e + 1
			}
			END {
				if (!found) print cand, cand + need - 1
			}
		'
}

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
	die "Run as root (for example: sudo $0)."
fi

[[ -f "$GUARD_TEMPLATE" ]] || die "Guard template not found: $GUARD_TEMPLATE"
command -v apt-get >/dev/null 2>&1 || die "This bootstrap supports Debian/Ubuntu hosts with apt-get only."
command -v systemctl >/dev/null 2>&1 || die "systemd (systemctl) is required."

# 1. Install only missing packages. catatonit is only a Recommends of podman,
# but required for rootless pod creation; iproute2 is used for probes/host IPs.
packages=(podman uidmap passt slirp4netns dbus-user-session catatonit iproute2 nftables ca-certificates)
missing_packages=()
for pkg in "${packages[@]}"; do
	if ! dpkg-query -W -f='${Status}' "$pkg" 2>/dev/null | grep -q '^install ok installed$'; then
		missing_packages+=("$pkg")
	fi
done
if (( ${#missing_packages[@]} > 0 )); then
	log "Installing missing packages: ${missing_packages[*]}"
	apt-get update
	DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends "${missing_packages[@]}"
else
	log "All required packages are already installed."
fi

for required_cmd in podman catatonit ip pasta newuidmap newgidmap; do
	command -v "$required_cmd" >/dev/null 2>&1 ||
		die "Required command '${required_cmd}' is missing after package installation."
done

# 2. Create the dedicated system user if absent.
if ! id -u "$PORTFOLIO_USER" >/dev/null 2>&1; then
	log "Creating system user ${PORTFOLIO_USER} (home ${PORTFOLIO_HOME}, shell /usr/sbin/nologin)"
	useradd --system --create-home --home-dir "$PORTFOLIO_HOME" \
		--shell /usr/sbin/nologin --user-group "$PORTFOLIO_USER"
else
	log "System user ${PORTFOLIO_USER} already exists; verifying it is still a locked, unprivileged service account."
	passwd_entry="$(getent passwd "$PORTFOLIO_USER")"
	IFS=: read -r _ _ _ _ _ existing_home existing_shell <<< "$passwd_entry"
	if [[ "$existing_shell" != "/usr/sbin/nologin" && "$existing_shell" != "/bin/false" ]]; then
		die "Existing user ${PORTFOLIO_USER} has shell '${existing_shell}'; expected /usr/sbin/nologin or /bin/false."
	fi
	if [[ "$existing_home" != "$PORTFOLIO_HOME" ]]; then
		die "Existing user ${PORTFOLIO_USER} has home '${existing_home}'; expected ${PORTFOLIO_HOME}."
	fi
	existing_groups=" $(id -nG "$PORTFOLIO_USER") "
	for privileged_group in root sudo adm wheel docker; do
		if [[ "$existing_groups" == *" ${privileged_group} "* ]]; then
			die "Existing user ${PORTFOLIO_USER} belongs to privileged group '${privileged_group}'. Refusing to reuse it."
		fi
	done
fi

uid="$(id -u "$PORTFOLIO_USER")"
gid="$(id -g "$PORTFOLIO_USER")"
[[ "$uid" =~ ^[0-9]+$ ]] || die "Could not determine numeric UID for ${PORTFOLIO_USER}."

# Ensure home and rootless Quadlet directory exist with the right ownership.
install -d -o "$uid" -g "$gid" -m 0750 "$PORTFOLIO_HOME"
install -d -o "$uid" -g "$gid" -m 0750 "${PORTFOLIO_HOME}/.config"
install -d -o "$uid" -g "$gid" -m 0750 "${PORTFOLIO_HOME}/.config/containers"
install -d -o "$uid" -g "$gid" -m 0750 "$QUADLET_DIR"

# 3. Ensure a non-overlapping 65536 subordinate UID/GID range exists.
for subfile in /etc/subuid /etc/subgid; do
	if [[ ! -e "$subfile" ]]; then
		install -m 0644 -o root -g root /dev/null "$subfile"
	fi
	[[ -r "$subfile" ]] || die "Cannot read ${subfile}."
done

if subid_has_range /etc/subuid "$PORTFOLIO_USER" "$SUID_RANGE_COUNT" &&
	subid_has_range /etc/subgid "$PORTFOLIO_USER" "$SUID_RANGE_COUNT"; then
	log "Subuid/subgid range for ${PORTFOLIO_USER} already present (>= ${SUID_RANGE_COUNT} IDs each)."
else
	read -r range_start range_end <<< "$(compute_free_subid_range)"
	[[ "$range_start" =~ ^[0-9]+$ && "$range_end" =~ ^[0-9]+$ ]] ||
		die "Failed to compute a free subuid/subgid range."
	log "Allocating non-overlapping subordinate range ${range_start}-${range_end} for ${PORTFOLIO_USER}"
	usermod --add-subuids "${range_start}-${range_end}" \
		--add-subgids "${range_start}-${range_end}" "$PORTFOLIO_USER"
fi

if ! subid_has_range /etc/subuid "$PORTFOLIO_USER" "$SUID_RANGE_COUNT"; then
	die "Verification failed: /etc/subuid has no ${SUID_RANGE_COUNT}-ID range for ${PORTFOLIO_USER}. Inspect /etc/subuid and /etc/subgid for overlaps, then add a free range with: usermod --add-subuids START-END --add-subgids START-END ${PORTFOLIO_USER}"
fi
if ! subid_has_range /etc/subgid "$PORTFOLIO_USER" "$SUID_RANGE_COUNT"; then
	die "Verification failed: /etc/subgid has no ${SUID_RANGE_COUNT}-ID range for ${PORTFOLIO_USER}. Inspect /etc/subuid and /etc/subgid for overlaps, then add a free range with: usermod --add-subuids START-END --add-subgids START-END ${PORTFOLIO_USER}"
fi

# 4. Enable lingering and make sure the rootless user manager is reachable.
log "Enabling linger for ${PORTFOLIO_USER}"
loginctl enable-linger "$PORTFOLIO_USER"
if [[ ! -S "/run/user/${uid}/bus" ]]; then
	systemctl start "user@${uid}.service" 2>/dev/null || true
	for _ in $(seq 1 25); do
		[[ -S "/run/user/${uid}/bus" ]] && break
		sleep 0.2
	done
fi
if [[ ! -S "/run/user/${uid}/bus" ]]; then
	warn "User manager bus /run/user/${uid}/bus is not up yet; deploy-release.sh will retry starting user@${uid}.service."
fi

# 5. Parse IPv4 nameservers from /etc/resolv.conf (no hardcoded resolvers).
if [[ ! -r /etc/resolv.conf ]]; then
	die "Cannot read /etc/resolv.conf to build the guard DNS allowlist."
fi
dns_servers=()
while read -r key value _rest; do
	[[ "${key:-}" == "nameserver" ]] || continue
	[[ -n "${value:-}" ]] || continue
	if is_ipv4 "$value"; then
		add_unique dns_servers "$value"
	else
		warn "Ignoring non-IPv4 nameserver '${value}' in /etc/resolv.conf."
	fi
done < /etc/resolv.conf

if (( ${#dns_servers[@]} == 0 )); then
	die "No IPv4 nameserver found in /etc/resolv.conf. Add an IPv4 resolver (for example Tailscale MagicDNS 100.100.100.100) and re-run this script."
fi
dns_csv="$(IFS=,; printf '%s' "${dns_servers[*]}")"
log "Guard DNS allowlist (UDP/TCP 53): ${dns_csv}"

# Collect host global IPv4 addresses so they are explicitly blocked too.
host_v4=()
if command -v ip >/dev/null 2>&1; then
	while read -r cidr; do
		addr="${cidr%%/*}"
		if [[ -n "$addr" ]] && is_ipv4 "$addr"; then
			add_unique host_v4 "$addr"
		fi
	done < <(ip -4 -o addr show scope global 2>/dev/null | awk '{print $4}')
else
	warn "ip command not found; skipping host global IPv4 discovery."
fi
host_v4_elements=""
if (( ${#host_v4[@]} > 0 )); then
	host_join="$(IFS=', '; printf '%s' "${host_v4[*]}")"
	host_v4_elements="elements = { ${host_join} }"
	log "Host IPv4 addresses added to guard block set: ${host_join}"
fi

# 6. Render and validate the nftables guard (dedicated table only).
nft_bin="/usr/sbin/nft"
if [[ ! -x "$nft_bin" ]]; then
	nft_bin="$(command -v nft || true)"
fi
[[ -n "$nft_bin" && -x "$nft_bin" ]] || die "nft binary not found after installing nftables."

tmp_guard="$(mktemp)"
tmp_unit="$(mktemp)"
cleanup() {
	rm -f "$tmp_guard" "$tmp_unit"
}
trap cleanup EXIT

if [[ -n "$host_v4_elements" ]]; then
	sed \
		-e "s|@PORTFOLIO_UID@|${uid}|g" \
		-e "s|@DNS_V4@|${dns_csv}|g" \
		-e "s|@HOST_V4_ELEMENTS@|${host_v4_elements}|g" \
		"$GUARD_TEMPLATE" > "$tmp_guard"
else
	sed \
		-e "s|@PORTFOLIO_UID@|${uid}|g" \
		-e "s|@DNS_V4@|${dns_csv}|g" \
		-e "/@HOST_V4_ELEMENTS@/d" \
		"$GUARD_TEMPLATE" > "$tmp_guard"
fi

if grep -qE '@(PORTFOLIO_UID|DNS_V4|HOST_V4_ELEMENTS)@' "$tmp_guard"; then
	die "Rendered guard still contains an unreplaced placeholder."
fi

if ! "$nft_bin" -c -f "$tmp_guard"; then
	die "Rendered nftables guard failed validation (nft -c -f). Nothing was loaded."
fi
log "nftables guard syntax validated (nft -c -f)."

install -d -m 0755 -o root -g root "$GUARD_DIR"
install -m 0644 -o root -g root "$tmp_guard" "$GUARD_FILE"
log "Installed ${GUARD_FILE}"

cat > "$tmp_unit" <<'UNIT'
[Unit]
Description=Portfolio rootless egress guard (nftables)
DefaultDependencies=no
After=local-fs.target
Wants=network-pre.target
Before=network-pre.target
Conflicts=shutdown.target
Before=shutdown.target

[Service]
Type=oneshot
RemainAfterExit=yes
ExecStart=/usr/sbin/nft -f /etc/portfolio/portfolio-guard.nft
# The rendered file atomically replaces its own table (create/delete/create), so a
# reload swaps rules without dropping the guard for a window.
ExecReload=/usr/sbin/nft -f /etc/portfolio/portfolio-guard.nft
ExecStop=-/usr/sbin/nft delete table inet portfolio_guard

[Install]
WantedBy=multi-user.target
UNIT
install -m 0644 -o root -g root "$tmp_unit" "$GUARD_UNIT"
log "Installed ${GUARD_UNIT}"

was_active=0
if systemctl is-active --quiet portfolio-guard.service; then
	was_active=1
fi
systemctl daemon-reload
if (( was_active )); then
	systemctl enable portfolio-guard.service
	systemctl reload-or-restart portfolio-guard.service
else
	systemctl enable --now portfolio-guard.service
fi
systemctl is-active --quiet portfolio-guard.service ||
	die "portfolio-guard.service did not become active."
"$nft_bin" list table inet portfolio_guard >/dev/null 2>&1 ||
	die "Table inet portfolio_guard is not loaded after starting portfolio-guard.service."
log "portfolio-guard.service is active; table inet portfolio_guard is loaded."

runtime_dir="/run/user/${uid}"
bus_addr="unix:path=${runtime_dir}/bus"

cat <<EOF

Bootstrap complete.

Next steps:
1. Create the Cloudflare Tunnel token secret for '${PORTFOLIO_USER}' (token read from stdin, never from argv/history):
   read -rsp 'Cloudflare tunnel token: ' CF_TOKEN; echo
   printf '%s' "\$CF_TOKEN" | runuser -u ${PORTFOLIO_USER} -- env HOME=${PORTFOLIO_HOME} XDG_RUNTIME_DIR=${runtime_dir} DBUS_SESSION_BUS_ADDRESS=${bus_addr} podman secret create cloudflared_token -
   unset CF_TOKEN

2. Deploy a released image digest:
   ${REPO_ROOT}/deploy/scripts/deploy-release.sh ghcr.io/snarpeppo/portfolio@sha256:<64 lowercase hex>

Notes:
- Changing /etc/resolv.conf requires re-running this script to regenerate the DNS allowlist in ${GUARD_FILE}.
- No container was started and no host input firewall or rootful Docker configuration was changed.
EOF
