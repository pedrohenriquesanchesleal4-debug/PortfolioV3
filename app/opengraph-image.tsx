import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a09",
          color: "#f3efe6",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", color: "#c9754a", fontSize: 28 }}>
          &gt; software developer
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 104,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            marginTop: 24,
          }}
        >
          <span>PEDRO</span>
          <span>HENRIQUE</span>
        </div>
        <div style={{ display: "flex", color: "#8c887d", fontSize: 30, marginTop: 32 }}>
          criador do Izanagi AI · 21 agentes · 103 skills
        </div>
      </div>
    ),
    { ...size }
  );
}
