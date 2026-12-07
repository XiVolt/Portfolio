import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Tristan Bras · Construire, relier, sécuriser."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          padding: "72px 80px",
          background: "#0e1013",
          color: "#e9e7e2",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#9c9ea4", fontFamily: "monospace" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#ff8a5c" }} />
          Alternance cybersécurité · septembre 2027
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, lineHeight: 1 }}>
          <span>Construire, relier,</span>
          <span style={{ color: "#ff8a5c", fontStyle: "italic" }}>sécuriser.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#9c9ea4" }}>
          <span style={{ color: "#e9e7e2" }}>Tristan Bras</span>
          <span>BUT Informatique · Orange · Voltura Code</span>
        </div>
      </div>
    ),
    size,
  )
}
