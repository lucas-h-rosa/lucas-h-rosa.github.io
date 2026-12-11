import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagem de compartilhamento (LinkedIn, WhatsApp, etc.) gerada no build.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#ecf0f8",
          background:
            "radial-gradient(60% 80% at 15% 20%, rgba(96,165,250,0.30), transparent), radial-gradient(50% 70% at 90% 10%, rgba(129,140,248,0.30), transparent), #000000",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#60a5fa" }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#111116",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {">_"}
          </div>
          <span>{site.location}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#8d97ab" }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 26, color: "#8d97ab" }}>
          <span>Web</span>
          <span style={{ color: "#60a5fa" }}>/</span>
          <span>Integrações</span>
          <span style={{ color: "#60a5fa" }}>/</span>
          <span>Automação</span>
          <span style={{ color: "#60a5fa" }}>/</span>
          <span>Robótica</span>
        </div>
      </div>
    ),
    size,
  );
}
