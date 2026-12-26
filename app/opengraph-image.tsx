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
          backgroundColor: "#000000",
          color: "#F5F5F5",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(61, 245, 197, 0.16) 1px, transparent 0)",
            backgroundSize: "36px 36px",
            opacity: 0.7,
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              border: "1px solid rgba(61, 245, 197, 0.4)",
              backgroundColor: "rgba(61, 245, 197, 0.08)",
              color: "#3DF5C5",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "2px",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "#3DF5C5",
              }}
            />
            INSIDE THE SYSTEM // {location.toUpperCase()}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: "92px",
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: "-3px",
              color: "#F5F5F5",
            }}
          >
            {name.toUpperCase()}
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 700,
              color: "#3DF5C5",
              letterSpacing: "-0.5px",
            }}
          >
            {role.toUpperCase()}
          </div>
          <div
            style={{
              fontSize: "21px",
              color: "#8A8F98",
              maxWidth: "900px",
              lineHeight: 1.45,
            }}
          >
            I build full-stack products and applied AI systems. Don&apos;t just read my work. Try it.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            borderTop: "1px solid rgba(245, 245, 245, 0.16)",
            paddingTop: "24px",
            zIndex: 10,
          }}
        >
          <div style={{ fontSize: "16px", color: "#F5F5F5", fontFamily: "monospace" }}>
            {githubUrl.replace("https://", "")}
          </div>
          <div style={{ fontSize: "16px", color: "#F5F5F5", fontFamily: "monospace" }}>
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
