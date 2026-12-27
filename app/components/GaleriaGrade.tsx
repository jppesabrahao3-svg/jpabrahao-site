"use client"

import Image from "next/image"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  ORDEM_FILTROS,
  PECAS_GALERIA,
  ROTULO_FORMATO,
  type FormatoPeca,
  type Peca,
} from "../lib/galeriaPecas"

const C = {
  bg: "#0C1009",
  card: "#253619",
  cardBorda: "#3A5228",
  verde: "#2FA36B",
  verdeClaro: "#7FD4A2",
  texto: "#E8EDE6",
  apoio: "#9DB096",
} as const

type Filtro = "tudo" | FormatoPeca

// Quantas peças carregam de imediato. O resto fica preguiçoso.
const PECAS_EAGER = 6

// Largura aproximada de uma coluna em cada faixa, para o navegador escolher a
// variante certa da imagem em vez de baixar a maior.
const SIZES_PECA =
  "(min-width: 1200px) 290px, (min-width: 900px) 31vw, (min-width: 640px) 47vw, 94vw"

function textoAlternativo(peca: Peca): string {
  const formato = ROTULO_FORMATO[peca.formato].toLowerCase()
  return `Peça de ${formato} criada com IA para a Pro Water, da leva de ${peca.mes}`
}

function usaPonteiro(): boolean {
  if (typeof window === "undefined") return true
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches
}

export default function GaleriaGrade() {
  const [filtro, setFiltro] = useState<Filtro>("tudo")
  const [aberta, setAberta] = useState<number | null>(null)

  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const origemRef = useRef<string | null>(null)
  const painelRef = useRef<HTMLDivElement | null>(null)
  const fecharRef = useRef<HTMLButtonElement | null>(null)

  const contagens = useMemo(() => {
    const mapa = new Map<FormatoPeca, number>()
    for (const peca of PECAS_GALERIA) {
      mapa.set(peca.formato, (mapa.get(peca.formato) ?? 0) + 1)
    }
    return mapa
  }, [])

  // Pílula sem nenhuma peça não aparece: filtrar para o vazio é um beco sem
  // saída. Se o formato for corrigido no manifesto, a pílula volta sozinha.
  const filtrosVisiveis = useMemo<Filtro[]>(
    () => ["tudo", ...ORDEM_FILTROS.filter((f) => (contagens.get(f) ?? 0) > 0)],
    [contagens],
  )

  const visiveis = useMemo(
    () => (filtro === "tudo" ? PECAS_GALERIA : PECAS_GALERIA.filter((p) => p.formato === filtro)),
    [filtro],
  )

  const trocarFiltro = useCallback((novo: Filtro) => {
    setAberta(null)
    setFiltro(novo)
  }, [])

  const abrir = useCallback((indice: number, arquivo: string) => {
    origemRef.current = arquivo
    setAberta(indice)
  }, [])

  const fechar = useCallback(() => {
    setAberta(null)
    const origem = origemRef.current
    origemRef.current = null
    if (origem) {
      // Devolve o foco ao card que abriu a caixa de luz.
      requestAnimationFrame(() => cardRefs.current[origem]?.focus())
    }
  }, [])

  const mover = useCallback(
    (passo: number) => {
      setAberta((atual) => {
        if (atual === null || visiveis.length === 0) return atual
        const proximo = (atual + passo + visiveis.length) % visiveis.length
        origemRef.current = visiveis[proximo].arquivo
        return proximo
      })
    },
    [visiveis],
  )

  // Esc fecha, setas navegam, Tab fica preso dentro da caixa de luz.
  useEffect(() => {
    if (aberta === null) return

    const onKey = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        evento.preventDefault()
        fechar()
        return
      }
      if (evento.key === "ArrowLeft") {
        evento.preventDefault()
        mover(-1)
        return
      }
      if (evento.key === "ArrowRight") {
        evento.preventDefault()
        mover(1)
        return
      }
      if (evento.key !== "Tab") return

      const painel = painelRef.current
      if (!painel) return
      const focaveis = Array.from(
        painel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement)
      if (focaveis.length === 0) return

      const primeiro = focaveis[0]
      const ultimo = focaveis[focaveis.length - 1]
      const ativo = document.activeElement

      if (evento.shiftKey && (ativo === primeiro || !painel.contains(ativo))) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && (ativo === ultimo || !painel.contains(ativo))) {
        evento.preventDefault()
        primeiro.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [aberta, fechar, mover])

  // Trava a rolagem do fundo e leva o foco para dentro da caixa ao abrir.
  useEffect(() => {
    if (aberta === null) return
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = "hidden"
    fecharRef.current?.focus()
    return () => {
      document.body.style.overflow = overflowAnterior
    }
  }, [aberta])

  const pecaAberta = aberta !== null ? visiveis[aberta] : undefined

  return (
    <section
      aria-labelledby="galeria-titulo"
      style={{ maxWidth: 1180, margin: "0 auto", padding: "0 20px 80px" }}
    >
      <h2
        id="galeria-titulo"
        style={{
          fontFamily: "var(--font-fraunces), serif",
          fontWeight: 600,
          fontSize: "clamp(20px, 2.6vw, 28px)",
          letterSpacing: "-0.01em",
          color: C.texto,
          margin: "0 0 6px",
        }}
      >
        Todas as peças
      </h2>
      <p style={{ fontSize: 15, lineHeight: 1.6, color: C.apoio, margin: "0 0 20px", maxWidth: 560 }}>
        {PECAS_GALERIA.length} peças entregues. Filtre por formato para varrer mais rápido.
      </p>

      <div
        role="group"
        aria-label="Filtrar peças por formato"
        style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}
      >
        {filtrosVisiveis.map((opcao) => {
          const ativo = filtro === opcao
          const total = opcao === "tudo" ? PECAS_GALERIA.length : contagens.get(opcao) ?? 0
          return (
            <button
              key={opcao}
              type="button"
              aria-pressed={ativo}
              onClick={() => trocarFiltro(opcao)}
              className="galeria-pilula"
              data-ativo={ativo ? "sim" : "nao"}
            >
              <span>{opcao === "tudo" ? "Tudo" : ROTULO_FORMATO[opcao]}</span>
              <span className="galeria-pilula-conta">{total}</span>
            </button>
          )
        })}
      </div>

      <div className="galeria-colunas">
        {visiveis.map((peca, indice) => (
          <button
            key={peca.arquivo}
            type="button"
            ref={(node) => {
              cardRefs.current[peca.arquivo] = node
            }}
            onClick={() => abrir(indice, peca.arquivo)}
            className="galeria-card"
            aria-label={`Abrir em tela cheia: ${textoAlternativo(peca)}`}
          >
            {peca.tipo === "video" ? (
              <VideoDoCard peca={peca} />
            ) : (
              <Image
                src={peca.src}
                alt={textoAlternativo(peca)}
                width={peca.largura}
                height={peca.altura}
                sizes={SIZES_PECA}
                loading={indice < PECAS_EAGER ? "eager" : "lazy"}
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            )}
            <span className="galeria-etiqueta" aria-hidden>
              {ROTULO_FORMATO[peca.formato]}
            </span>
          </button>
        ))}
      </div>

      {pecaAberta && (
        <div
          className="modal-overlay galeria-caixa"
          onClick={fechar}
          role="presentation"
        >
          <div
            ref={painelRef}
            role="dialog"
            aria-modal="true"
            aria-label={textoAlternativo(pecaAberta)}
            className="galeria-caixa-painel"
            onClick={(evento) => evento.stopPropagation()}
          >
            <div className="galeria-caixa-barra">
              <button
                type="button"
                ref={fecharRef}
                onClick={fechar}
                className="galeria-caixa-botao"
                aria-label="Fechar"
              >
                ×
              </button>
            </div>

            <div className="galeria-caixa-peca">
              {pecaAberta.tipo === "video" ? (
                <video
                  key={pecaAberta.arquivo}
                  src={pecaAberta.src}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={textoAlternativo(pecaAberta)}
                  style={{ display: "block", maxWidth: "100%", maxHeight: "100%", margin: "0 auto" }}
                />
              ) : (
                <Image
                  key={pecaAberta.arquivo}
                  src={pecaAberta.src}
                  alt={textoAlternativo(pecaAberta)}
                  width={pecaAberta.largura}
                  height={pecaAberta.altura}
                  sizes="92vw"
                  loading="eager"
                  style={{
                    display: "block",
                    width: "auto",
                    height: "auto",
                    maxWidth: "100%",
                    maxHeight: "100%",
                    margin: "0 auto",
                  }}
                />
              )}
            </div>

            <div className="galeria-caixa-rodape">
              {visiveis.length > 1 && (
                <button
                  type="button"
                  onClick={() => mover(-1)}
                  className="galeria-caixa-botao"
                  aria-label="Peça anterior"
                >
                  ←
                </button>
              )}
              <p className="galeria-caixa-legenda">
                {ROTULO_FORMATO[pecaAberta.formato]} · {pecaAberta.mes}
                <span className="galeria-caixa-posicao">
                  {" "}
                  — {(aberta ?? 0) + 1} de {visiveis.length}
                </span>
              </p>
              {visiveis.length > 1 && (
                <button
                  type="button"
                  onClick={() => mover(1)}
                  className="galeria-caixa-botao"
                  aria-label="Próxima peça"
                >
                  →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

// Vídeo como card comum da grade: parado por padrão, toca no ponteiro em cima
// quando existe ponteiro, e ao entrar na tela quando não existe (celular).
function VideoDoCard({ peca }: { peca: Peca }) {
  const ref = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (semMovimento) return

    if (usaPonteiro()) {
      const entrar = () => void video.play().catch(() => {})
      const sair = () => {
        video.pause()
        video.currentTime = 0
      }
      const card = video.closest("button")
      card?.addEventListener("mouseenter", entrar)
      card?.addEventListener("mouseleave", sair)
      card?.addEventListener("focus", entrar)
      card?.addEventListener("blur", sair)
      return () => {
        card?.removeEventListener("mouseenter", entrar)
        card?.removeEventListener("mouseleave", sair)
        card?.removeEventListener("focus", entrar)
        card?.removeEventListener("blur", sair)
      }
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) void video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.5 },
    )
    observador.observe(video)
    return () => observador.disconnect()
  }, [])

  // Sem poster, um video parado e um retangulo preto na grade. O fragmento
  // "#t=0.1" faz o navegador buscar e pintar o primeiro quadro, e "metadata"
  // garante que ele baixe so o cabecalho para isso, nao o arquivo inteiro.
  return (
    <video
      ref={ref}
      src={`${peca.src}#t=0.1`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={textoAlternativo(peca)}
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        aspectRatio: `${peca.largura} / ${peca.altura}`,
        backgroundColor: C.bg,
      }}
    />
  )
}
