import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Prerender at build time so the OG image is generated once and served statically
// (fonts are read from ./assets during the build, not at request time).
export const dynamic = "force-static";

export const alt = "Gabriele Battistata - Fullstack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const [interSemiBold, interBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/Inter-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/Inter-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f6f9ff",
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 1000,
            height: 470,
            borderRadius: 20,
            background: "#ffffff",
            border: "1px solid rgba(193, 199, 211, 0.6)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 96,
              height: 96,
              borderRadius: 9999,
              background: "#005da8",
              color: "#ffffff",
              fontFamily: "Inter",
              fontSize: 24,
              fontWeight: 600,
              lineHeight: 1.4,
              letterSpacing: "-0.01em",
              marginBottom: 36,
            }}
          >
            GB
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Inter",
              fontSize: 48,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#171c21",
              letterSpacing: "-0.02em",
            }}
          >
            Gabriele Battistata
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Inter",
              fontSize: 24,
              fontWeight: 600,
              lineHeight: 1.4,
              color: "#414752",
              letterSpacing: "-0.01em",
              marginTop: 16,
            }}
          >
            Fullstack Developer
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Inter",
          data: interSemiBold,
          style: "normal",
          weight: 600,
        },
        {
          name: "Inter",
          data: interBold,
          style: "normal",
          weight: 700,
        },
      ],
    }
  );
}
