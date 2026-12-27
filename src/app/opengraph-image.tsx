import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BERLIN } from "@/lib/site";
import { AUTHOR_ROLE } from "@/lib/metadata";

// Prerender at build time so the OG image is generated once and served statically
// (fonts are read from ./assets during the build, not at request time).
export const dynamic = "force-static";

export const alt = `Gabriele Battistata — ${AUTHOR_ROLE}, Berlin`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Registro palette (Ledger light)
const CANVAS = "#FFFFFF";
const SURFACE = "#F4F4F1";
const INK = "#0A0A0A";
const INK_SOFT = "#3D3D3D";
const MUTED = "#5F5F5F";
const RULE = "#0A0A0A";
const HAIRLINE = "#D8D8D4";
const ACCENT = "#0B4FD6";

const monoLabel = {
  fontFamily: "JetBrains Mono",
  fontSize: 18,
  fontWeight: 500,
  letterSpacing: 1.8,
  textTransform: "uppercase" as const,
  color: MUTED,
};

const value = {
  fontFamily: "Geist",
  fontSize: 22,
  fontWeight: 600,
  letterSpacing: 0.8,
  textTransform: "uppercase" as const,
  color: INK,
};

export default async function Image() {
  const [geistMedium, geistSemiBold, geistBold, monoMedium] = await Promise.all([
    readFile(join(process.cwd(), "assets/Geist-Medium.ttf")),
    readFile(join(process.cwd(), "assets/Geist-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/Geist-Bold.ttf")),
    readFile(join(process.cwd(), "assets/JetBrainsMono-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: CANVAS,
          color: INK,
          fontFamily: "Geist",
        }}
      >
        {/* Meta band */}
        <div
          style={{
            display: "flex",
            alignItems: "stretch",
            height: 96,
            borderBottom: `2px solid ${RULE}`,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1.5,
              padding: "0 48px",
            }}
          >
            <div style={monoLabel}>[Location]</div>
            <div style={{ ...value, marginTop: 6 }}>
              {`${BERLIN.city}, ${BERLIN.country} (${BERLIN.coordinatesCompact})`}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              padding: "0 32px",
              borderLeft: `1px solid ${HAIRLINE}`,
            }}
          >
            <div style={monoLabel}>[Role]</div>
            <div style={{ ...value, marginTop: 6 }}>{AUTHOR_ROLE}</div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 0.8,
              padding: "0 32px",
              borderLeft: `1px solid ${HAIRLINE}`,
            }}
          >
            <div style={monoLabel}>[In software]</div>
            <div style={{ ...value, marginTop: 6 }}>5+ years</div>
          </div>
        </div>

        {/* Main ledger row */}
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 820,
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "JetBrains Mono",
                fontSize: 22,
                fontWeight: 500,
                letterSpacing: 2.4,
                color: ACCENT,
              }}
            >
              [00] — PORTFOLIO
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Geist",
                fontSize: 86,
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: -2.6,
                marginTop: 20,
              }}
            >
              GABRIELE
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Geist",
                fontSize: 86,
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: -2.6,
              }}
            >
              BATTISTATA
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Geist",
                fontSize: 26,
                fontWeight: 600,
                letterSpacing: 2.4,
                color: INK_SOFT,
                marginTop: 24,
              }}
            >
              {AUTHOR_ROLE.toUpperCase()}
            </div>
          </div>

          {/* Live mark, echoing the favicon / Logo3DFallback ring geometry */}
          <svg width="168" height="168" viewBox="0 0 512 512" style={{ marginLeft: 32 }}>
            <circle cx="256" cy="256" r="256" fill={ACCENT} />
            <ellipse
              cx="256"
              cy="216"
              rx="150"
              ry="46"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="30"
            />
            <ellipse
              cx="256"
              cy="310"
              rx="150"
              ry="46"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="30"
            />
          </svg>
        </div>

        {/* Base row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 78,
            padding: "0 64px",
            borderTop: `2px solid ${RULE}`,
            background: SURFACE,
            fontFamily: "JetBrains Mono",
            fontSize: 17,
            fontWeight: 500,
            letterSpacing: 1.6,
            color: INK_SOFT,
          }}
        >
          <div style={{ display: "flex" }}>GABRIELE BATTISTATA</div>
          <div style={{ display: "flex", color: MUTED }}>
            BUILT WITH NEXT.JS &amp; TAILWIND
          </div>
          <div style={{ display: "flex" }}>
            {`${BERLIN.city.toUpperCase()} · 52.5200°N 13.4050°E`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: geistMedium,
          style: "normal",
          weight: 500,
        },
        {
          name: "Geist",
          data: geistSemiBold,
          style: "normal",
          weight: 600,
        },
        {
          name: "Geist",
          data: geistBold,
          style: "normal",
          weight: 700,
        },
        {
          name: "JetBrains Mono",
          data: monoMedium,
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
