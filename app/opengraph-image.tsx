import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "JP Abrahão — Sistemas, Automação com IA e Marketing"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const C = {
  bg: "#0C1009",
  surface: "#131A0F",
  green: "#2FA36B",
  greenLight: "#7FD4A2",
  text: "#E8EDE6",
  muted: "#9DB096",
} as const

export default async function Image() {
  const fontsDir = join(process.cwd(), "app", "og-fonts")
  const [interRegular, interBold, frauncesSemiBold, logoSvg] = await Promise.all([
    readFile(join(fontsDir, "Inter-Regular.woff")),
    readFile(join(fontsDir, "Inter-Bold.woff")),
    readFile(join(fontsDir, "Fraunces-SemiBold.woff")),
    readFile(join(process.cwd(), "app", "icon.svg"), "base64"),
  ])
  const logoSrc = `data:image/svg+xml;base64,${logoSvg}`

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
          background: `linear-gradient(135deg, ${C.bg} 0%, ${C.surface} 100%)`,
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={logoSrc} width={56} height={56} />
          <span style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 28, color: C.text }}>
            JP Abrahão
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Fraunces",
            fontWeight: 600,
            fontSize: 54,
            lineHeight: 1.22,
            letterSpacing: "-0.01em",
            maxWidth: 980,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", columnGap: 16, rowGap: 4 }}>
            {[
              { t: "Sua", c: C.text },
              { t: "empresa", c: C.text },
              { t: "não", c: C.text },
              { t: "precisa", c: C.text },
              { t: "de", c: C.green },
              { t: "uma", c: C.green },
              { t: "software", c: C.green },
              { t: "house.", c: C.green },
            ].map((w) => (
              <span key={w.t} style={{ color: w.c }}>
                {w.t}
              </span>
            ))}
          </div>
          <span style={{ color: C.text, marginTop: 6 }}>Precisa de resultado.</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", width: 10, height: 10, borderRadius: 999, backgroundColor: C.green }} />
            <span
              style={{
                display: "flex",
                fontFamily: "Inter",
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: C.greenLight,
              }}
            >
              Sistemas · Automação com IA · Marketing
            </span>
          </div>
          <span style={{ display: "flex", fontFamily: "Inter", fontWeight: 400, fontSize: 20, color: C.muted }}>
            jpabrahao.com.br
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interRegular, weight: 400, style: "normal" },
        { name: "Inter", data: interBold, weight: 700, style: "normal" },
        { name: "Fraunces", data: frauncesSemiBold, weight: 600, style: "normal" },
      ],
    }
  )
}
