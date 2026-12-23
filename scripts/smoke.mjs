#!/usr/bin/env node
/**
 * Post-build smoke test for the portfolio.
 *
 * Zero dependencies (Node 24 fetch). Spawns `next start` on 127.0.0.1:3100
 * (override with SMOKE_PORT), waits for /robots.txt, then checks headers,
 * pages, metadata, OG image, sitemap, robots, CV PDF and 404.
 *
 * Required env:
 *   SITE_URL    canonical origin baked into the build (must not be the legacy host)
 * Optional env:
 *   VERCEL_ENV  "production" disables noindex expectations; anything else expects noindex
 *   SMOKE_PORT  local port (default 3100)
 */

import { spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEGACY_HOST = "gabriele-battistata.vercel.app";
const REQUEST_TIMEOUT_MS = 10_000;
const READY_TIMEOUT_MS = 30_000;
const WATCHDOG_MS = 60_000;
const POLL_INTERVAL_MS = 200;
const PDF_PATH = "/cv/Gabriele_Battistata_CV.pdf";
const PDF_NAME = "Gabriele_Battistata_CV.pdf";
const PAGES = ["/", "/projects", "/models", "/cv"];
const EXPECTED_CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; script-src-attr 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";

const ctx = {
  siteOrigin: "",
  localOrigin: "",
  expectNoIndex: true,
};

let passed = 0;
let serverProcess = null;
let serverSpawnError = null;
let serverOutput = "";
let watchdogTimer = null;

/* -------------------------------------------------------------------------- */
/* Assertions                                                                 */
/* -------------------------------------------------------------------------- */

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function pass(label) {
  passed += 1;
  console.log(`  ok  ${label}`);
}

/* -------------------------------------------------------------------------- */
/* Config                                                                     */
/* -------------------------------------------------------------------------- */

function readConfig() {
  const raw = process.env.SITE_URL?.trim();
  assert(
    raw,
    "SITE_URL is required (e.g. SITE_URL=https://portfolio.example)"
  );

  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`SITE_URL is not a valid URL: "${raw}"`);
  }
  assert(
    url.protocol === "https:" || url.protocol === "http:",
    `SITE_URL must use http or https: "${raw}"`
  );
  assert(
    !url.username && !url.password,
    `SITE_URL must not contain credentials: "${raw}"`
  );
  assert(
    url.pathname === "/" && !url.search && !url.hash,
    `SITE_URL must be an origin only (no path, query or hash): "${raw}"`
  );

  const hostname = url.hostname.toLowerCase().replace(/\.$/, "");
  assert(
    hostname !== LEGACY_HOST,
    `SITE_URL must not be the legacy Vercel host (${LEGACY_HOST})`
  );

  const portRaw = process.env.SMOKE_PORT?.trim();
  const port = portRaw ? Number(portRaw) : 3100;
  assert(
    Number.isInteger(port) && port > 0 && port < 65536,
    `SMOKE_PORT must be an integer between 1 and 65535 (got "${portRaw}")`
  );

  return {
    siteOrigin: url.origin,
    port,
    expectNoIndex: process.env.VERCEL_ENV !== "production",
  };
}

/* -------------------------------------------------------------------------- */
/* HTTP helpers                                                               */
/* -------------------------------------------------------------------------- */

function request(pathname) {
  const url =
    pathname.startsWith("http://") || pathname.startsWith("https://")
      ? pathname
      : `${ctx.localOrigin}${pathname}`;
  return fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: { "user-agent": "portfolio-smoke/1.0" },
  });
}

function assertNoLegacy(value, label) {
  assert(
    !String(value).toLowerCase().includes(LEGACY_HOST),
    `${label}: legacy host ${LEGACY_HOST} must not appear (${value})`
  );
}

function assertCommonHeaders(res, label) {
  const csp = res.headers.get("content-security-policy");
  assert(
    csp === EXPECTED_CSP,
    `${label}: Content-Security-Policy mismatch (got ${JSON.stringify(csp)})`
  );
  assert(
    res.headers.get("content-security-policy-report-only") === null,
    `${label}: Content-Security-Policy-Report-Only must not be sent`
  );
  assert(
    (res.headers.get("x-content-type-options") ?? "").toLowerCase() ===
      "nosniff",
    `${label}: expected X-Content-Type-Options: nosniff`
  );
  assert(
    (res.headers.get("x-frame-options") ?? "").toUpperCase() === "DENY",
    `${label}: expected X-Frame-Options: DENY`
  );
  assert(
    (res.headers.get("referrer-policy") ?? "").toLowerCase() ===
      "strict-origin-when-cross-origin",
    `${label}: expected Referrer-Policy: strict-origin-when-cross-origin (got ${JSON.stringify(res.headers.get("referrer-policy"))})`
  );
  const permissionsPolicy = res.headers.get("permissions-policy") ?? "";
  assert(
    permissionsPolicy.includes("camera=()") &&
      permissionsPolicy.includes("microphone=()") &&
      permissionsPolicy.includes("geolocation=()"),
    `${label}: expected Permissions-Policy camera/microphone/geolocation (got ${JSON.stringify(permissionsPolicy)})`
  );
  assert(
    (res.headers.get("cross-origin-opener-policy") ?? "").toLowerCase() ===
      "same-origin",
    `${label}: expected Cross-Origin-Opener-Policy: same-origin`
  );
  assert(
    res.headers.get("x-powered-by") === null,
    `${label}: X-Powered-By must be absent`
  );

  const xRobots = res.headers.get("x-robots-tag");
  if (ctx.expectNoIndex) {
    const normalized = (xRobots ?? "").toLowerCase();
    assert(
      normalized.includes("noindex") && normalized.includes("nofollow"),
      `${label}: expected X-Robots-Tag: noindex, nofollow (got ${JSON.stringify(xRobots)})`
    );
  } else {
    assert(
      xRobots === null,
      `${label}: X-Robots-Tag must be absent in production (got ${JSON.stringify(xRobots)})`
    );
  }
}

/* -------------------------------------------------------------------------- */
/* HTML helpers                                                               */
/* -------------------------------------------------------------------------- */

const NAMED_ENTITIES = {
  amp: "&",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
};

function decodeEntities(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    const lower = entity.toLowerCase();
    if (lower.startsWith("#x") || lower.startsWith("#")) {
      const code = lower.startsWith("#x")
        ? Number.parseInt(lower.slice(2), 16)
        : Number.parseInt(lower.slice(1), 10);
      return Number.isInteger(code) && code >= 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    }
    return NAMED_ENTITIES[lower] ?? match;
  });
}

function parseAttributes(tagSource) {
  const attrs = {};
  const body = tagSource
    .replace(/^<\s*[a-zA-Z0-9:-]+/, "")
    .replace(/\/?\s*>$/, "");
  const re =
    /([a-zA-Z_:][a-zA-Z0-9_:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = re.exec(body))) {
    const [, name, dq, sq, bare] = match;
    attrs[name.toLowerCase()] = decodeEntities(dq ?? sq ?? bare ?? "");
  }
  return attrs;
}

function findTags(html, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>`, "gi");
  return [...html.matchAll(re)].map((match) => parseAttributes(match[0]));
}

function getMeta(html, attr, value) {
  const tag = findTags(html, "meta").find(
    (attrs) => (attrs[attr] ?? "").toLowerCase() === value.toLowerCase()
  );
  return tag?.content ?? null;
}

function getCanonicalHrefs(html) {
  return findTags(html, "link")
    .filter((attrs) =>
      (attrs.rel ?? "")
        .toLowerCase()
        .split(/\s+/)
        .includes("canonical")
    )
    .map((attrs) => attrs.href)
    .filter(Boolean);
}

function getRobotsMetaContents(html) {
  return findTags(html, "meta")
    .filter((attrs) => (attrs.name ?? "").toLowerCase() === "robots")
    .map((attrs) => (attrs.content ?? "").toLowerCase());
}

function stripScriptsAndStyles(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function assertUrlMatchesPage(actual, pagePath, label) {
  assert(actual, `${label}: missing`);
  let parsed;
  try {
    parsed = new URL(actual);
  } catch {
    throw new Error(`${label}: not an absolute URL (${actual})`);
  }
  assert(
    parsed.origin === ctx.siteOrigin,
    `${label}: expected origin ${ctx.siteOrigin}, got ${parsed.origin}`
  );
  const normalizePath = (value) => value.replace(/\/+$/, "");
  const expectedPath = pagePath === "/" ? "" : pagePath;
  assert(
    normalizePath(parsed.pathname) === expectedPath,
    `${label}: expected path ${pagePath}, got ${parsed.pathname}`
  );
  assert(
    !parsed.search && !parsed.hash,
    `${label}: unexpected query/hash (${actual})`
  );
  assertNoLegacy(actual, label);
}

/* -------------------------------------------------------------------------- */
/* Checks                                                                     */
/* -------------------------------------------------------------------------- */

async function checkHtmlPage(pagePath) {
  const res = await request(pagePath);
  const html = await res.text();

  assertCommonHeaders(res, `GET ${pagePath}`);
  pass(`GET ${pagePath}: security headers`);

  assert(res.status === 200, `GET ${pagePath}: expected 200, got ${res.status}`);
  const contentType = res.headers.get("content-type") ?? "";
  assert(
    /^text\/html\b/i.test(contentType),
    `GET ${pagePath}: expected text/html, got ${JSON.stringify(contentType)}`
  );
  pass(`GET ${pagePath}: 200 text/html`);

  const visible = stripScriptsAndStyles(html);
  const h1Count = (visible.match(/<h1\b/gi) ?? []).length;
  assert(
    h1Count === 1,
    `GET ${pagePath}: expected exactly one <h1>, found ${h1Count}`
  );
  pass(`GET ${pagePath}: single <h1>`);

  const canonical = getCanonicalHrefs(html);
  assert(
    canonical.length === 1,
    `GET ${pagePath}: expected exactly one canonical link, found ${canonical.length} (${canonical.join(", ")})`
  );
  assertUrlMatchesPage(canonical[0], pagePath, `GET ${pagePath}: canonical`);
  pass(`GET ${pagePath}: canonical matches origin + path`);

  const ogUrl = getMeta(html, "property", "og:url");
  assertUrlMatchesPage(ogUrl, pagePath, `GET ${pagePath}: og:url`);
  pass(`GET ${pagePath}: og:url matches origin + path`);

  // Nested openGraph/twitter objects are replaced wholesale by Next, so the
  // share image has to be re-declared on every route (file convention alone
  // only reaches the root page).
  const ogImage = getMeta(html, "property", "og:image");
  assert(ogImage, `GET ${pagePath}: missing og:image`);
  let ogImageUrl;
  try {
    ogImageUrl = new URL(ogImage);
  } catch {
    throw new Error(`GET ${pagePath}: og:image is not absolute (${ogImage})`);
  }
  assert(
    ogImageUrl.origin === ctx.siteOrigin,
    `GET ${pagePath}: og:image origin must be ${ctx.siteOrigin}, got ${ogImageUrl.origin}`
  );
  assert(
    ogImageUrl.pathname.startsWith("/opengraph-image"),
    `GET ${pagePath}: unexpected og:image path (${ogImageUrl.pathname})`
  );
  assertNoLegacy(ogImage, `GET ${pagePath}: og:image`);
  pass(`GET ${pagePath}: og:image is absolute`);

  const twitterImage = getMeta(html, "name", "twitter:image");
  assert(twitterImage, `GET ${pagePath}: missing twitter:image`);
  assert(
    twitterImage.startsWith(`${ctx.siteOrigin}/opengraph-image`),
    `GET ${pagePath}: twitter:image must start with ${ctx.siteOrigin}/opengraph-image (got ${twitterImage})`
  );
  assertNoLegacy(twitterImage, `GET ${pagePath}: twitter:image`);
  pass(`GET ${pagePath}: twitter:image is absolute`);

  const robotsMetas = getRobotsMetaContents(html);
  if (ctx.expectNoIndex) {
    assert(
      robotsMetas.some(
        (content) => content.includes("noindex") && content.includes("nofollow")
      ),
      `GET ${pagePath}: expected <meta name="robots" content="noindex, nofollow">, got ${JSON.stringify(robotsMetas)}`
    );
    pass(`GET ${pagePath}: meta robots noindex, nofollow`);
  } else {
    assert(
      robotsMetas.length === 0,
      `GET ${pagePath}: meta robots must be absent in production, got ${JSON.stringify(robotsMetas)}`
    );
    pass(`GET ${pagePath}: no meta robots (production)`);
  }

  return { html, visible };
}

function checkHomeExtras(html) {
  const ldScripts = [
    ...html.matchAll(
      /<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    ),
  ];
  assert(ldScripts.length > 0, "GET /: missing JSON-LD script");

  let person = null;
  for (const match of ldScripts) {
    let parsed;
    try {
      parsed = JSON.parse(match[1]);
    } catch (error) {
      throw new Error(
        `GET /: JSON-LD is not valid JSON (${error.message})`
      );
    }
    const items = Array.isArray(parsed) ? parsed : [parsed];
    for (const item of items) {
      const types = Array.isArray(item?.["@type"])
        ? item["@type"]
        : [item?.["@type"]];
      if (types.includes("Person")) person = item;
    }
  }
  assert(person, 'GET /: JSON-LD has no @type "Person"');
  assertNoLegacy(JSON.stringify(person), "GET /: JSON-LD");
  pass("GET /: JSON-LD Person is parsable");

  const ogImage = getMeta(html, "property", "og:image");
  assert(ogImage, "GET /: missing og:image");
  let imageUrl;
  try {
    imageUrl = new URL(ogImage);
  } catch {
    throw new Error(`GET /: og:image is not absolute (${ogImage})`);
  }
  assert(
    imageUrl.protocol === "https:" || imageUrl.protocol === "http:",
    `GET /: og:image must be absolute http(s) (${ogImage})`
  );
  assert(
    imageUrl.origin === ctx.siteOrigin,
    `GET /: og:image origin must be ${ctx.siteOrigin}, got ${imageUrl.origin}`
  );
  assertNoLegacy(ogImage, "GET /: og:image");
  pass(`GET /: og:image is absolute (${imageUrl.pathname})`);

  return imageUrl;
}

async function checkOgImage(imageUrl) {
  const localPath = `${imageUrl.pathname}${imageUrl.search}`;
  const res = await request(localPath);
  const bytes = new Uint8Array(await res.arrayBuffer());

  assertCommonHeaders(res, `GET ${localPath}`);
  pass(`GET ${localPath}: security headers`);

  assert(res.status === 200, `GET ${localPath}: expected 200, got ${res.status}`);
  const contentType = res.headers.get("content-type") ?? "";
  assert(
    /^image\/png\b/i.test(contentType),
    `GET ${localPath}: expected image/png, got ${JSON.stringify(contentType)}`
  );
  assert(
    bytes.byteLength > 10 * 1024,
    `GET ${localPath}: expected >10KB, got ${bytes.byteLength} bytes`
  );
  pass(`GET ${localPath}: 200 image/png >10KB (${bytes.byteLength} bytes)`);
}

async function checkRobots() {
  const res = await request("/robots.txt");
  const body = await res.text();

  assertCommonHeaders(res, "GET /robots.txt");
  pass("GET /robots.txt: security headers");

  assert(res.status === 200, `GET /robots.txt: expected 200, got ${res.status}`);
  assert(
    /^\s*Allow:\s*\/\s*$/m.test(body),
    "GET /robots.txt: missing Allow: /"
  );
  assert(
    body.includes(`Sitemap: ${ctx.siteOrigin}/sitemap.xml`),
    `GET /robots.txt: missing Sitemap: ${ctx.siteOrigin}/sitemap.xml`
  );
  assertNoLegacy(body, "GET /robots.txt");
  pass("GET /robots.txt: Allow + Sitemap");
}

async function checkSitemap() {
  const res = await request("/sitemap.xml");
  const body = await res.text();

  assertCommonHeaders(res, "GET /sitemap.xml");
  pass("GET /sitemap.xml: security headers");

  assert(res.status === 200, `GET /sitemap.xml: expected 200, got ${res.status}`);
  for (const pagePath of PAGES) {
    const expected = `${ctx.siteOrigin}${pagePath === "/" ? "" : pagePath}`;
    const locRe = new RegExp(
      `<loc>\\s*${escapeRegExp(expected)}/?\\s*</loc>`
    );
    assert(
      locRe.test(body),
      `GET /sitemap.xml: missing <loc> for ${pagePath} (${expected})`
    );
  }
  assertNoLegacy(body, "GET /sitemap.xml");
  pass("GET /sitemap.xml: includes /, /projects, /models, /cv");
}

async function checkPdf() {
  const res = await request(PDF_PATH);
  const buffer = Buffer.from(await res.arrayBuffer());

  assertCommonHeaders(res, `GET ${PDF_PATH}`);
  pass(`GET ${PDF_PATH}: security headers`);

  assert(res.status === 200, `GET ${PDF_PATH}: expected 200, got ${res.status}`);
  const contentType = (res.headers.get("content-type") ?? "").toLowerCase();
  assert(
    contentType.startsWith("application/pdf"),
    `GET ${PDF_PATH}: expected application/pdf, got ${JSON.stringify(contentType)}`
  );
  const disposition = res.headers.get("content-disposition") ?? "";
  assert(
    /^inline\b/i.test(disposition),
    `GET ${PDF_PATH}: expected inline Content-Disposition, got ${JSON.stringify(disposition)}`
  );
  assert(
    disposition.includes(`filename="${PDF_NAME}"`),
    `GET ${PDF_PATH}: expected filename="${PDF_NAME}", got ${JSON.stringify(disposition)}`
  );
  const cacheControl = (res.headers.get("cache-control") ?? "").trim();
  assert(
    cacheControl === "public, max-age=0, must-revalidate",
    `GET ${PDF_PATH}: unexpected Cache-Control ${JSON.stringify(cacheControl)}`
  );
  assert(
    buffer.byteLength > 10 * 1024,
    `GET ${PDF_PATH}: expected >10KB, got ${buffer.byteLength} bytes`
  );
  assert(
    buffer.subarray(0, 5).toString("ascii") === "%PDF-",
    `GET ${PDF_PATH}: body does not start with %PDF-`
  );
  pass(`GET ${PDF_PATH}: 200 PDF with inline headers (${buffer.byteLength} bytes)`);
}

async function checkNotFound() {
  const notFoundPath = "/this-page-does-not-exist-smoke";
  const res = await request(notFoundPath);
  const html = await res.text();

  assertCommonHeaders(res, `GET ${notFoundPath}`);
  pass(`GET ${notFoundPath}: security headers`);

  assert(
    res.status === 404,
    `GET ${notFoundPath}: expected 404, got ${res.status}`
  );
  const contentType = res.headers.get("content-type") ?? "";
  assert(
    /^text\/html\b/i.test(contentType),
    `GET ${notFoundPath}: expected text/html, got ${JSON.stringify(contentType)}`
  );
  const robotsMetas = getRobotsMetaContents(html);
  assert(
    robotsMetas.some((content) => content.includes("noindex")),
    `GET ${notFoundPath}: expected meta robots noindex, got ${JSON.stringify(robotsMetas)}`
  );
  pass(`GET ${notFoundPath}: 404 with meta robots noindex`);
}

async function runChecks() {
  const pages = new Map();
  for (const pagePath of PAGES) {
    pages.set(pagePath, await checkHtmlPage(pagePath));
  }

  const home = pages.get("/");
  const ogImage = checkHomeExtras(home.html);
  await checkOgImage(ogImage);

  const cv = pages.get("/cv");
  const pdfLinkRe = new RegExp(
    `href=["']${escapeRegExp(PDF_PATH)}["']`
  );
  assert(
    pdfLinkRe.test(cv.html),
    `GET /cv: missing link to ${PDF_PATH}`
  );
  pass("GET /cv: links to the PDF");

  await checkRobots();
  await checkSitemap();
  await checkPdf();
  await checkNotFound();
}

/* -------------------------------------------------------------------------- */
/* Server lifecycle                                                           */
/* -------------------------------------------------------------------------- */

function appendServerOutput(chunk) {
  if (serverOutput.length < 32_000) serverOutput += chunk;
}

function spawnServer(port) {
  const nextBin = path.join(
    ROOT,
    "node_modules",
    "next",
    "dist",
    "bin",
    "next"
  );
  const child = spawn(
    process.execPath,
    [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      cwd: ROOT,
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    }
  );
  child.stdout.setEncoding("utf8");
  child.stderr.setEncoding("utf8");
  child.stdout.on("data", appendServerOutput);
  child.stderr.on("data", appendServerOutput);
  child.on("error", (error) => {
    serverSpawnError = error;
  });
  return child;
}

async function waitForReady(child) {
  const deadline = Date.now() + READY_TIMEOUT_MS;
  let lastError = null;

  while (Date.now() < deadline) {
    if (serverSpawnError) {
      throw new Error(
        `failed to spawn next start: ${serverSpawnError.message}`
      );
    }
    if (child.exitCode !== null || child.signalCode !== null) {
      throw new Error(
        `next start exited before becoming ready (code ${child.exitCode}, signal ${child.signalCode})`
      );
    }
    try {
      const res = await request("/robots.txt");
      await res.body?.cancel();
      if (res.status === 200) return;
      lastError = new Error(`GET /robots.txt returned ${res.status}`);
    } catch (error) {
      lastError = error;
    }
    await sleep(POLL_INTERVAL_MS);
  }

  throw new Error(
    `next start did not become ready within ${READY_TIMEOUT_MS / 1000}s${
      lastError ? ` (${lastError.message})` : ""
    }`
  );
}

async function stopServer() {
  const child = serverProcess;
  serverProcess = null;
  if (!child || child.exitCode !== null || child.signalCode !== null) return;

  const exited = once(child, "exit").catch(() => []);
  child.kill("SIGTERM");
  const forceKill = setTimeout(() => {
    if (child.exitCode === null && child.signalCode === null) {
      try {
        child.kill("SIGKILL");
      } catch {
        /* ignore */
      }
    }
  }, 3000);

  await Promise.race([exited, sleep(5000, undefined, { ref: false })]);
  clearTimeout(forceKill);
  if (child.exitCode === null && child.signalCode === null) {
    try {
      child.kill("SIGKILL");
    } catch {
      /* ignore */
    }
  }
}

function armWatchdog() {
  watchdogTimer = setTimeout(() => {
    console.error(
      `\nFAIL smoke test watchdog fired after ${WATCHDOG_MS / 1000}s`
    );
    const child = serverProcess;
    if (child && child.exitCode === null && child.signalCode === null) {
      try {
        child.kill("SIGKILL");
      } catch {
        /* ignore */
      }
    }
    process.exit(1);
  }, WATCHDOG_MS);
}

async function fail(error) {
  clearTimeout(watchdogTimer);
  const message = error instanceof Error ? error.message : String(error);
  console.error(`\nFAIL ${message}`);
  if (serverOutput.trim()) {
    console.error("\n--- next start output ---");
    console.error(serverOutput.trim());
    console.error("--- end output ---");
  }
  await stopServer();
  process.exit(1);
}

let interrupted = false;
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    if (interrupted) return;
    interrupted = true;
    console.error(`\nFAIL smoke test interrupted (${signal})`);
    clearTimeout(watchdogTimer);
    const child = serverProcess;
    if (child && child.exitCode === null && child.signalCode === null) {
      try {
        child.kill("SIGKILL");
      } catch {
        /* ignore */
      }
    }
    process.exit(1);
  });
}

async function main() {
  const config = readConfig();
  ctx.siteOrigin = config.siteOrigin;
  ctx.expectNoIndex = config.expectNoIndex;
  ctx.localOrigin = `http://127.0.0.1:${config.port}`;

  console.log(
    `Smoke test — SITE_URL=${ctx.siteOrigin} VERCEL_ENV=${
      process.env.VERCEL_ENV ?? "(unset)"
    } expectNoIndex=${ctx.expectNoIndex}`
  );
  console.log(`Starting next start on ${ctx.localOrigin} ...`);

  armWatchdog();
  serverProcess = spawnServer(config.port);
  await waitForReady(serverProcess);
  console.log("Server ready. Running checks:\n");

  await runChecks();

  clearTimeout(watchdogTimer);
  await stopServer();
  console.log(`\nPASS smoke test (${passed} checks)`);
  process.exit(0);
}

main().catch(fail);
