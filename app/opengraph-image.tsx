import { ImageResponse } from "next/og";
import { name, role, location, githubUrl, linkedinUrl } from "@/data/site";

export const runtime = "nodejs";

export const alt = `${name} — ${role}`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F6F2",
          color: "#111113",
          padding: "64px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "15px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#2743E3",
            }}
          >
            Built and Shipped · {location}
          </div>
          <div style={{ fontSize: "15px", color: "#5F6066", fontFamily: "monospace" }}>
            CGPA 8.97 · B.Tech CSE
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "88px",
              fontWeight: 700,
              lineHeight: 0.96,
              letterSpacing: "-2.5px",
              color: "#111113",
            }}
          >
            {name}
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              color: "#2743E3",
            }}
          >
            {role}
          </div>
          <div
            style={{
              fontSize: "21px",
              color: "#5F6066",
              maxWidth: "880px",
              lineHeight: 1.45,
            }}
          >
            Final-year B.Tech Computer Science student building full-stack products and applied AI systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            borderTop: "1px solid rgba(17, 17, 19, 0.14)",
            paddingTop: "24px",
          }}
        >
          <div style={{ fontSize: "16px", color: "#111113", fontFamily: "monospace" }}>
            {githubUrl.replace("https://", "")}
          </div>
          <div style={{ fontSize: "16px", color: "#111113", fontFamily: "monospace" }}>
            {linkedinUrl.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
