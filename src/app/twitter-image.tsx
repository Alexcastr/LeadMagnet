import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "LeadMagnet - Dashboard CRM"
export const size = {
  width: 1200,
  height: 600,
}
export const contentType = "image/png"

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "54px",
          background: "linear-gradient(120deg, #111827 0%, #581c87 55%, #ea580c 100%)",
          color: "white",
          fontFamily: "sans-serif",
          gap: "28px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
          <div style={{ fontSize: "30px", fontWeight: 700, opacity: 0.95 }}>LeadMagnet</div>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.06 }}>
            Convierte más leads
            <br />
            con datos + IA
          </div>
          <div style={{ fontSize: "26px", opacity: 0.9 }}>
            Dashboard de pipeline para marketing y ventas
          </div>
        </div>

        <div
          style={{
            width: "260px",
            height: "260px",
            borderRadius: "26px",
            background: "rgba(255,255,255,0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "92px",
            fontWeight: 700,
          }}
        >
          LM
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
