import Link from "next/link"
import type { Metadata } from "next"
import Logo from "../components/Logo"
import Simbolo from "../components/Simbolo"

export const metadata: Metadata = {
  title: "Identidade de marca",
  description: "Paleta, tipografia, logotipo e tom de voz da marca JP Abrahão.",
  alternates: {
    canonical: "/marca",
  },
  robots: {
    index: false,
    follow: false,
  },
}

const C = {
  bg:         "#0C1009",
  surface:    "#131A0F",
  card:       "#253619",
  border:     "#3A5228",
  green:      "#2FA36B",
  greenDim:   "#1A5C3C",
  greenFaint: "#0D2318",
  greenLight: "#7FD4A2",
  text:       "#E8EDE6",
  muted:      "#9DB096",
  amber:      "#D9A03C",
} as const

const palette = [
  { hex: "#0C1009", name: "Fundo da página", note: "Nunca preto puro.", dark: false },
  { hex: "#131A0F", name: "Seção alternada", note: "", dark: false },
  { hex: "#253619", name: "Card", note: "Elevação sobre o fundo — não pintura de destaque.", dark: false },
  { hex: "#3A5228", name: "Borda de card", note: "", dark: false },
  { hex: "#2FA36B", name: "Verde primário", note: "Não vai sobre card: 2,76:1, reprova em contraste.", dark: true },
  { hex: "#7FD4A2", name: "Verde claro", note: "Verde sobre card.", dark: true },
  { hex: "#1A5C3C", name: "Verde escuro", note: "Verde sobre fundo claro.", dark: false },
  { hex: "#0D2318", name: "Verde quase preto", note: "", dark: false },
  { hex: "#E8EDE6", name: "Texto", note: "Nunca branco puro.", dark: true },
  { hex: "#9DB096", name: "Texto de apoio", note: "Legenda, não parágrafo.", dark: true },
  { hex: "#D9A03C", name: "Âmbar", note: "Alerta, nunca decoração.", dark: true },
]

const quebras = [
  "Trocar a cor",
  "Distorcer em um eixo só",
  "Rotacionar",
  "Adicionar sombra ou brilho",
  "Aplicar sobre foto cheia",
  "Reescrever o nome",
]

const voz = [
  {
    evitar: "Nossa equipe desenvolve soluções sob medida para o seu negócio.",
    usar: "Eu construo o sistema junto com você, do diagnóstico à entrega.",
  },
  {
    evitar: "Ganhos expressivos de produtividade e eficiência operacional.",
    usar: "De seis horas por dia para uma hora e meia.",
  },
  {
    evitar: "A melhor solução do mercado, com resultados garantidos.",
    usar: "Funciona bem para relatório recorrente. Para o que muda toda semana, não compensa.",
  },
  {
    evitar: "Vamos implementar um pipeline de ETL com orquestração via webhook.",
    usar: "Os dados das três planilhas passam a se juntar sozinhos, toda madrugada.",
  },
]

export default function MarcaPage() {
  const font        = { fontFamily: "var(--font-inter), system-ui, sans-serif" }
  const titleFont    = { fontFamily: "var(--font-inter), sans-serif" }
  const displayFont = { fontFamily: "var(--font-fraunces), serif" }
  const soraFont     = { fontFamily: "var(--font-sora), sans-serif" }
  const label = { fontSize: 12, ...titleFont, color: C.green, letterSpacing: "0.1em", textTransform: "uppercase" as const, fontWeight: 700 }
  const h2    = { ...displayFont, fontWeight: 600, fontSize: "clamp(26px, 3.6vw, 38px)", letterSpacing: "-0.01em", color: C.text, marginTop: 10 }
  const wrap  = { maxWidth: 1000, margin: "0 auto", padding: "0 24px" }

  return (
    <main style={{ ...font, backgroundColor: C.bg, color: C.text, minHeight: "100vh" }}>

      {/* NAV */}
      <div style={{ ...wrap, padding: "28px 24px 0" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: C.muted, textDecoration: "none" }}>
          <span aria-hidden>←</span> Voltar
        </Link>
      </div>

      {/* HERO */}
      <section style={{ ...wrap, padding: "40px 24px 88px" }}>
        <span style={label}>Guia de marca</span>
        <h1 style={{ ...h2, fontSize: "clamp(32px, 4.6vw, 50px)", marginBottom: 20 }}>Identidade visual</h1>
        <p style={{ fontSize: 17, lineHeight: 1.75, color: C.text, maxWidth: "62ch" }}>
          JP Abrahão é consultoria individual — sistemas, automação e marketing com IA para empresas de pequeno e médio porte. Toda decisão visual e de texto reforça a mesma ideia: é uma pessoa só, resolvendo um problema específico, sem inflar o que entrega.
        </p>
      </section>

      {/* PALETA */}
      <section style={{ ...wrap, padding: "0 24px 96px" }}>
        <span style={label}>Paleta</span>
        <h2 style={h2}>Cores e regras de uso</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: C.muted, maxWidth: "64ch", marginTop: 14, marginBottom: 32 }}>
          Onze cores, todas dentro da família verde, mais um âmbar reservado para alerta. Nenhuma é decorativa — cada uma tem um lugar em que funciona e outro em que reprova contraste.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginBottom: 40 }}>
          {palette.map((p) => (
            <div key={p.hex} style={{ border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden", backgroundColor: C.card }}>
              <div style={{ height: 76, backgroundColor: p.hex, display: "flex", alignItems: "flex-end", padding: 10 }}>
                <span style={{ ...soraFont, fontSize: 12, fontWeight: 700, color: p.dark ? C.bg : C.text, backgroundColor: p.dark ? "rgba(12,16,9,0.12)" : "rgba(232,237,230,0.12)", padding: "3px 8px", borderRadius: 4 }}>
                  {p.hex}
                </span>
              </div>
              <div style={{ padding: "12px 14px 16px" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: p.note ? 4 : 0 }}>{p.name}</div>
                {p.note && <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.5 }}>{p.note}</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Demonstração de contraste */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 40 }}>
          <div style={{ backgroundColor: C.card, border: `1px solid ${C.amber}`, borderRadius: 10, padding: "20px 22px" }}>
            <div style={{ fontSize: 12, ...titleFont, fontWeight: 700, color: C.amber, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 10 }}>Errado — reprova contraste</div>
            <div style={{ ...soraFont, fontWeight: 700, fontSize: 20, color: C.green }}>Texto verde primário sobre card</div>
            <div style={{ fontSize: 12.5, color: C.muted, marginTop: 8 }}>#2FA36B sobre #253619 dá 2,76:1. Parece funcionar a olho — não funciona no teste.</div>
          </div>
          <div style={{ backgroundColor: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "20px 22px" }}>
            <div style={{ fontSize: 12, ...titleFont, fontWeight: 700, color: C.greenLight, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 10 }}>Certo</div>
            <div style={{ ...soraFont, fontWeight: 700, fontSize: 20, color: C.greenLight }}>Verde claro sobre card</div>
            <div style={{ fontSize: 12.5, color: C.muted, marginTop: 8 }}>#7FD4A2 sobre #253619 passa. Sobre fundo claro, o verde correto é #1A5C3C.</div>
          </div>
        </div>

        <ul style={{ display: "grid", gap: 10, fontSize: 14.5, color: C.text, lineHeight: 1.6, paddingLeft: 0, listStyle: "none" }}>
          {[
            "Sobre fundo claro, verde é #1A5C3C — o verde primário perde contraste em superfície off-white.",
            "#9DB096 é legenda, não parágrafo. Texto corrido de leitura usa #E8EDE6.",
            "Âmbar é alerta, nunca decoração. É a única cor fora da família verde.",
            "Nunca preto puro nem branco puro. O fundo é #0C1009 e o texto é #E8EDE6.",
          ].map((t) => (
            <li key={t} style={{ display: "flex", gap: 10 }}>
              <span style={{ color: C.green, flexShrink: 0 }} aria-hidden>—</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <div style={wrap}><div style={{ height: 1, backgroundColor: C.border }} /></div>

      {/* HIERARQUIA */}
      <section style={{ ...wrap, padding: "96px 24px" }}>
        <span style={label}>Hierarquia</span>
        <h2 style={h2}>Elevação, não cor</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: C.muted, maxWidth: "64ch", marginTop: 14, marginBottom: 32 }}>
          Hierarquia se cria por elevação de superfície: card mais claro que o fundo, com borda visível. Pintar cards de verde gastaria a cor de marca como papel de parede — por isso o preenchimento sólido só aparece como estado de interação, nunca permanente.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {["Card A", "Card B", "Card C"].map((t) => (
            <div key={t} className="elevated-card" tabIndex={0} style={{ borderRadius: 8, padding: "22px 20px" }}>
              <div style={{ ...soraFont, fontWeight: 700, fontSize: 16, color: "var(--ec-primary)", marginBottom: 6 }}>{t}</div>
              <div style={{ fontSize: 13, color: "var(--ec-caption)" }}>Passe o mouse ou dê foco — o preenchimento é o estado de interação.</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: C.muted, marginTop: 18 }}>
          Um destaque por seção, no máximo. Dentro de um mesmo grupo, os cards são pares — destaque fixo sugere uma importância que o conteúdo não tem.
        </p>
      </section>

      <div style={wrap}><div style={{ height: 1, backgroundColor: C.border }} /></div>

      {/* TIPOGRAFIA */}
      <section style={{ ...wrap, padding: "96px 24px" }}>
        <span style={label}>Tipografia</span>
        <h2 style={h2}>Três famílias, três funções</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: C.muted, maxWidth: "64ch", marginTop: 14, marginBottom: 40 }}>
          Nenhuma família substitui a outra. Cada uma tem um trabalho específico e não sai dele.
        </p>

        <div style={{ display: "grid", gap: 28 }}>
          <div style={{ backgroundColor: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "28px 28px 30px" }}>
            <div style={{ ...soraFont, fontWeight: 700, fontSize: 34, color: C.text, marginBottom: 10 }}>Sora <span style={{ fontWeight: 300, color: C.muted }}>Aa 12,3×</span></div>
            <div style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, maxWidth: "58ch" }}>Exclusiva da marca. Logotipo, rótulos curtos e números de destaque. Nunca em texto corrido — foi desenhada para interface e cansa em bloco longo.</div>
          </div>
          <div style={{ backgroundColor: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "28px 28px 30px" }}>
            <div style={{ ...displayFont, fontWeight: 600, fontSize: 34, color: C.text, marginBottom: 10 }}>Fraunces — Sua empresa não precisa de uma software house.</div>
            <div style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, maxWidth: "58ch" }}>Títulos e chamadas. Serifada, com formas ligeiramente irregulares — é isso que faz a marca ler como pessoa escrevendo, não empresa comunicando.</div>
          </div>
          <div style={{ backgroundColor: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "28px 28px 30px" }}>
            <div style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: 18, lineHeight: 1.7, color: C.text, marginBottom: 10 }}>
              Inter — o relatório que hoje leva três horas para ficar pronto passa a chegar pronto, todo dia, sem ninguém copiar e colar nada.
            </div>
            <div style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, maxWidth: "58ch" }}>Texto corrido, formulários e tabelas. Neutra de propósito. Nunca abaixo de 16 pixels no corpo.</div>
          </div>
        </div>

        <p style={{ fontSize: 13, color: C.muted, marginTop: 24 }}>
          Evite: acentuar uma palavra solta no título com cor ou itálico, rótulo em caixa alta acima de cada seção, sublinhado em título — lê como link.
        </p>
      </section>

      <div style={wrap}><div style={{ height: 1, backgroundColor: C.border }} /></div>

      {/* LOGOTIPO E SÍMBOLO */}
      <section style={{ ...wrap, padding: "96px 24px" }}>
        <span style={label}>Logotipo e símbolo</span>
        <h2 style={h2}>JP Abrahão, com acento</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: C.muted, maxWidth: "64ch", marginTop: 14, marginBottom: 36 }}>
          Nunca "JP Abrahao", "J.P." ou "Jp". No logotipo, "JP" vai em Sora peso 700 no verde primário e "Abrahão" em peso 300 no tom de texto — o contraste de espessura é intencional: "JP" aproxima, "Abrahão" dá peso.
        </p>

        <div style={{ backgroundColor: C.greenFaint, border: `1px solid ${C.greenDim}`, borderRadius: 10, padding: "36px 28px", marginBottom: 32, display: "flex", justifyContent: "center" }}>
          <Logo />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 32 }}>
          <div style={{ backgroundColor: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "28px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <span style={{ color: C.green }}>
              <Simbolo size={72} />
            </span>
            <div style={{ textAlign: "center" as const }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Traço aberto</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>Versão principal, para fundo escuro.</div>
            </div>
          </div>
          <div style={{ backgroundColor: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "28px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="Símbolo JP Abrahão, versão em bloco sólido" width={72} height={72} />
            <div style={{ textAlign: "center" as const }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>Bloco sólido</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>Versão reduzida, para favicon e avatar — os traços finos somem abaixo de 32px.</div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 12 }}>Seis coisas que quebram a marca</div>
        <ul style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10, paddingLeft: 0, listStyle: "none" }}>
          {quebras.map((q) => (
            <li key={q} style={{ display: "flex", gap: 8, fontSize: 13.5, color: C.muted, alignItems: "flex-start" }}>
              <span style={{ color: C.amber, flexShrink: 0 }} aria-hidden>✕</span>
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </section>

      <div style={wrap}><div style={{ height: 1, backgroundColor: C.border }} /></div>

      {/* TOM DE VOZ */}
      <section style={{ ...wrap, padding: "96px 24px 112px" }}>
        <span style={label}>Tom de voz</span>
        <h2 style={h2}>Primeira pessoa, número no lugar de adjetivo</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: C.muted, maxWidth: "64ch", marginTop: 14, marginBottom: 36 }}>
          É uma pessoa só, e isso é vantagem. Sem superlativo, sem prometer resultado antes de entender o problema — o texto diz o que dá, o que não dá e o que não vale a pena fazer.
        </p>

        <div style={{ display: "grid", gap: 16 }}>
          {voz.map((v) => (
            <div key={v.usar} style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 10 }}>
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, padding: "16px 18px", backgroundColor: C.surface }}>
                  <div style={{ fontSize: 11, ...titleFont, fontWeight: 700, color: C.amber, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 8 }}>Evitar</div>
                  <div style={{ fontSize: 14.5, color: C.muted, lineHeight: 1.6 }}>{v.evitar}</div>
                </div>
                <div style={{ border: `1px solid ${C.greenDim}`, borderRadius: 8, padding: "16px 18px", backgroundColor: C.greenFaint }}>
                  <div style={{ fontSize: 11, ...titleFont, fontWeight: 700, color: C.greenLight, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 8 }}>Usar</div>
                  <div style={{ fontSize: 14.5, color: C.text, lineHeight: 1.6 }}>{v.usar}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${C.border}`, backgroundColor: C.bg }}>
        <div style={{ ...wrap, padding: "24px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 12 }}>
          <Logo />
          <span style={{ fontSize: 13, color: C.muted }}>© 2026 · jpabrahao.com.br</span>
        </div>
      </footer>
    </main>
  )
}
