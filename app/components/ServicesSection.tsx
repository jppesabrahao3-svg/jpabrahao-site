import Link from "next/link"

type ServiceItem = { tag: string; title: string; desc: string }

type Colors = {
  bg: string
  surface: string
  card: string
  border: string
  green: string
  greenDim: string
  greenFaint: string
  greenLight: string
  text: string
  muted: string
  darkMuted: string
}

export default function ServicesSection({ services, colors: C }: { services: ServiceItem[]; colors: Colors }) {
  return (
    <div className="services-grid">
      {services.map((s) => {
        const tagPill = (
          <span style={{ fontFamily: "var(--font-inter), sans-serif", display: "inline-block", alignSelf: "flex-start", fontSize: 11, fontWeight: 700, color: C.green, letterSpacing: "0.08em", backgroundColor: C.greenFaint, padding: "4px 10px", borderRadius: 4 }}>{s.tag}</span>
        )
        const cardStyle = {
          textAlign: "left" as const,
          borderRadius: 8, padding: "32px 28px", display: "flex", flexDirection: "column" as const, gap: 14,
        }

        return s.tag === "CONTEÚDO" ? (
          <Link
            key={s.tag}
            href="/marketing-com-ia"
            className="case-card elevated-card"
            style={{ ...cardStyle, color: "inherit", textDecoration: "none" }}
          >
            {tagPill}
            <h3 style={{ fontFamily: "var(--font-fraunces), serif", fontWeight: 600, fontSize: 18, color: "var(--ec-primary)", lineHeight: 1.3 }}>{s.title}</h3>
            <p style={{ fontSize: 16, color: "var(--ec-body)", lineHeight: 1.7 }}>{s.desc}</p>
            <div style={{ fontSize: 12, color: "var(--ec-link)", fontWeight: 600, display: "flex", alignItems: "center", gap: 6, marginTop: "auto" }}>
              Ver resultados <span aria-hidden>→</span>
            </div>
          </Link>
        ) : (
          <div key={s.tag} className="elevated-card" tabIndex={0} style={cardStyle}>
            {tagPill}
            <h3 style={{ fontFamily: "var(--font-fraunces), serif", fontWeight: 600, fontSize: 18, color: "var(--ec-primary)", lineHeight: 1.3 }}>{s.title}</h3>
            <p style={{ fontSize: 16, color: "var(--ec-body)", lineHeight: 1.7 }}>{s.desc}</p>
          </div>
        )
      })}
    </div>
  )
}
