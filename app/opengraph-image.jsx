import { ImageResponse } from "next/og";

export const alt = "Ruiz Gakio | Full-Stack Developer in Nairobi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#fbf6ec",
          color: "#1b1b1f",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#f26b21" }}>
          FULL-STACK DEVELOPER · NAIROBI
        </div>
        <div style={{ display: "flex", fontSize: 130, fontWeight: 700, marginTop: 24 }}>
          Ruiz Gakio
        </div>
        <div style={{ display: "flex", fontSize: 44, marginTop: 24, opacity: 0.7 }}>
          Fast, mobile-friendly web apps
        </div>
      </div>
    ),
    size
  );
}
