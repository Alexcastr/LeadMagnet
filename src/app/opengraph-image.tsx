import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "LeadMagnet - CRM para creadores digitales"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          background: "linear-gradient(135deg, #3b0764 0%, #6d28d9 45%, #fb923c 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            LM
          </div>
          <div style={{ fontSize: "30px", fontWeight: 700 }}>LeadMagnet</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "880px" }}>
          <div style={{ fontSize: "66px", fontWeight: 800, lineHeight: 1.02 }}>
            CRM de Leads para
            <br />
            Creadores Digitales
          </div>
          <div style={{ fontSize: "30px", opacity: 0.92 }}>
            Gestión de embudos, analítica y resumen inteligente con IA
          </div>
        </div>

        <div style={{ fontSize: "24px", opacity: 0.86 }}>
          One Million Copy SAS
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
