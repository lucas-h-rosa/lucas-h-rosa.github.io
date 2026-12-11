import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Ícone da aba: o mesmo hexágono com ">_" do cabeçalho. O Satori não aceita
// <text> em SVG, então o hexágono é um polígono e o texto é uma div por cima.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative" }}>
        <svg width="64" height="64" viewBox="0 0 64 64" style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5" fill="#101215" stroke="#2bb1dc" strokeWidth="3" />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 64,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#2bb1dc",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {">_"}
        </div>
      </div>
    ),
    size,
  );
}
