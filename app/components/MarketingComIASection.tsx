"use client"

import { useCallback, useState } from "react"
import MarketingMetrics from "./MarketingMetrics"
import MoodboardParallax from "./MoodboardParallax"
import GaleriaGrade from "./GaleriaGrade"

type MoodboardItem = { src: string; type: "image" | "video"; width: number; height: number }
type Colors = { bg: string; border: string; green: string; muted: string }

// Altura inicial usada antes da primeira medicao real (evita flash sem padding).
const HEADER_HEIGHT_FALLBACK = 160

export default function MarketingComIASection({ items, colors: C }: { items: MoodboardItem[]; colors: Colors }) {
  const [headerHeight, setHeaderHeight] = useState(HEADER_HEIGHT_FALLBACK)

  // O header e sticky e encolhe quando a pagina rola. Se o padding acompanhasse
  // essa altura, tudo abaixo subiria ~120px no primeiro scroll — era a maior
  // fonte de salto de layout da pagina. Fica o maior valor ja medido: o espaco
  // continua suficiente para os cards do topo do moodboard e nao se move mais.
  const registrarAltura = useCallback((altura: number) => {
    setHeaderHeight((atual) => Math.max(atual, altura))
  }, [])

  return (
    <>
      <MarketingMetrics colors={C} onHeightChange={registrarAltura} />

      {/* Abertura: o moodboard com parallax. A mascara de gradiente dissolve a
          base dele na grade que vem abaixo, em vez de cortar seco. */}
      <div className="galeria-transicao" style={{ paddingTop: headerHeight }}>
        <MoodboardParallax items={items} colors={C} />
      </div>

      <GaleriaGrade />
    </>
  )
}
