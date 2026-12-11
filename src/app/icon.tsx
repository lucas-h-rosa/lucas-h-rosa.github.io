import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Ícone da aba: o mesmo ">_" do cabeçalho.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          background: "#000000",
          color: "#60a5fa",
          fontSize: 34,
          fontWeight: 700,
        }}
      >
        {">_"}
      </div>
    ),
    size,
  );
}
