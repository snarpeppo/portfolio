import { ImageResponse } from "next/og";

export const alt = "Gabriele Battistata - Fullstack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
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
            borderRadius: 48,
            background: "#f6f9ff",
            boxShadow:
              "-20px -20px 28px #ffffff, 20px 20px 28px rgba(13, 39, 80, 0.18)",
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
              fontSize: 44,
              fontWeight: 700,
              marginBottom: 36,
            }}
          >
            GB
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
              color: "#171c21",
              letterSpacing: "-0.02em",
            }}
          >
            Gabriele Battistata
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              fontWeight: 500,
              color: "#005da8",
              marginTop: 16,
            }}
          >
            Fullstack Developer
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
