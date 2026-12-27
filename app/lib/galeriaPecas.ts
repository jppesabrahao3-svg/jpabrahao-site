import manifesto from "./galeriaManifest.json"

export type FormatoPeca = "feed" | "carrossel" | "story" | "capa" | "video"
export type TipoPeca = "imagem" | "video"

export type PecaManifesto = {
  arquivo: string
  largura: number
  altura: number
  mes: string
  formato: FormatoPeca
  tipo: TipoPeca
}

export type Peca = PecaManifesto & { src: string }

// O manifesto e gerado por scripts/gerar-manifesto-galeria.mjs e pode ser
// corrigido a mao depois, por isso a leitura passa por um cast explicito em vez
// de confiar na inferencia do JSON.
const pecas = manifesto as PecaManifesto[]

export const PECAS_GALERIA: Peca[] = pecas.map((peca) => ({
  ...peca,
  src:
    peca.tipo === "video"
      ? `/demo-marketing/videos/${peca.arquivo}`
      : `/demo-marketing/imagens/${peca.arquivo}`,
}))

export const ROTULO_FORMATO: Record<FormatoPeca, string> = {
  feed: "Feed",
  carrossel: "Carrossel",
  story: "Story",
  capa: "Capa",
  video: "Vídeo",
}

// Ordem das pílulas de filtro. "capa" fica fora: quando aparecer no manifesto,
// entra pela contagem calculada em tempo de execução.
export const ORDEM_FILTROS: FormatoPeca[] = ["feed", "carrossel", "story", "capa", "video"]
