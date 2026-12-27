// Gera app/lib/galeriaManifest.json a partir dos arquivos em
// public/demo-marketing/imagens e public/demo-marketing/videos.
//
// Uso:
//   node scripts/gerar-manifesto-galeria.mjs            -> grava, mas nao sobrescreve
//   node scripts/gerar-manifesto-galeria.mjs --forcar   -> sobrescreve o JSON existente
//
// A inferencia de formato pela proporcao acerta a maioria, nao todas. O JSON e
// feito para ser corrigido a mao depois, por isso o script se recusa a
// sobrescrever um arquivo que ja existe sem o --forcar.

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { imageSize } from "image-size"

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const DIR_IMAGENS = path.join(RAIZ, "public", "demo-marketing", "imagens")
const DIR_VIDEOS = path.join(RAIZ, "public", "demo-marketing", "videos")
const SAIDA = path.join(RAIZ, "app", "lib", "galeriaManifest.json")

const EXT_IMAGEM = /\.(png|jpe?g|webp|avif|gif)$/i
const EXT_VIDEO = /\.(mp4|webm|mov|m4v)$/i

// Ordem cronologica da operacao. Peca sem prefixo de mes cai em "junho",
// que e a leva mais antiga.
const MESES = [
  "janeiro", "fevereiro", "marco", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
]
const MES_PADRAO = "junho"

// Dimensao usada quando nao conseguimos ler o arquivo (vertical de reels).
const DIMENSAO_RESERVA = { largura: 1080, altura: 1920 }

function lerDiretorio(dir) {
  try {
    return fs.readdirSync(dir)
  } catch {
    console.warn(`aviso: diretorio nao encontrado, ignorado -> ${dir}`)
    return []
  }
}

function mesDoArquivo(arquivo) {
  const prefixo = path.basename(arquivo).split("-")[0].toLowerCase()
  return MESES.includes(prefixo) ? prefixo : MES_PADRAO
}

// razao = altura / largura
function formatoPelaProporcao(largura, altura) {
  const razao = altura / largura
  if (razao >= 1.6) return "story"
  if (razao >= 1.15) return "carrossel"
  if (razao >= 0.85) return "feed"
  return "capa"
}

function dimensoesDaImagem(caminho) {
  try {
    const { width, height } = imageSize(fs.readFileSync(caminho))
    if (!width || !height) throw new Error("dimensao vazia")
    return { largura: width, altura: height }
  } catch (erro) {
    console.warn(`aviso: nao li as dimensoes de ${path.basename(caminho)} (${erro.message}); usei ${DIMENSAO_RESERVA.largura}x${DIMENSAO_RESERVA.altura}`)
    return { ...DIMENSAO_RESERVA }
  }
}

// Le largura e altura de exibicao do primeiro tkhd de video dentro de um MP4.
// Caminha pelas caixas (boxes) ISO-BMFF: moov > trak > tkhd. As dimensoes ficam
// nos ultimos 8 bytes do tkhd, em ponto fixo 16.16.
function dimensoesDoMp4(buffer) {
  function percorrer(inicio, fim) {
    let posicao = inicio
    while (posicao + 8 <= fim) {
      let tamanho = buffer.readUInt32BE(posicao)
      const tipo = buffer.toString("latin1", posicao + 4, posicao + 8)
      let conteudo = posicao + 8

      if (tamanho === 1) {
        // Tamanho de 64 bits vem logo depois do tipo.
        if (conteudo + 8 > fim) return null
        tamanho = Number(buffer.readBigUInt64BE(conteudo))
        conteudo += 8
      } else if (tamanho === 0) {
        tamanho = fim - posicao
      }
      if (tamanho < 8 || posicao + tamanho > fim) return null

      const fimDaCaixa = posicao + tamanho

      if (tipo === "moov" || tipo === "trak") {
        const achado = percorrer(conteudo, fimDaCaixa)
        if (achado) return achado
      } else if (tipo === "tkhd") {
        const largura = buffer.readUInt32BE(fimDaCaixa - 8) / 65536
        const altura = buffer.readUInt32BE(fimDaCaixa - 4) / 65536
        // Faixa de audio tem tkhd com 0x0; so serve a faixa de video.
        if (largura >= 1 && altura >= 1) {
          return { largura: Math.round(largura), altura: Math.round(altura) }
        }
      }

      posicao = fimDaCaixa
    }
    return null
  }

  return percorrer(0, buffer.length)
}

function dimensoesDoVideo(caminho) {
  try {
    if (/\.(mp4|mov|m4v)$/i.test(caminho)) {
      const achado = dimensoesDoMp4(fs.readFileSync(caminho))
      if (achado) return achado
    }
    throw new Error("formato de container nao suportado pelo leitor")
  } catch (erro) {
    console.warn(`aviso: nao li as dimensoes de ${path.basename(caminho)} (${erro.message}); usei ${DIMENSAO_RESERVA.largura}x${DIMENSAO_RESERVA.altura}`)
    return { ...DIMENSAO_RESERVA }
  }
}

function ordenar(a, b) {
  const difMes = MESES.indexOf(a.mes) - MESES.indexOf(b.mes)
  if (difMes !== 0) return difMes
  return a.arquivo.localeCompare(b.arquivo, "pt-BR", { numeric: true })
}

function montarItens() {
  const imagens = lerDiretorio(DIR_IMAGENS)
    .filter((f) => EXT_IMAGEM.test(f))
    .map((arquivo) => {
      const { largura, altura } = dimensoesDaImagem(path.join(DIR_IMAGENS, arquivo))
      return {
        arquivo,
        largura,
        altura,
        mes: mesDoArquivo(arquivo),
        formato: formatoPelaProporcao(largura, altura),
        tipo: "imagem",
      }
    })

  const videos = lerDiretorio(DIR_VIDEOS)
    .filter((f) => EXT_VIDEO.test(f))
    .map((arquivo) => {
      const { largura, altura } = dimensoesDoVideo(path.join(DIR_VIDEOS, arquivo))
      return {
        arquivo,
        largura,
        altura,
        mes: mesDoArquivo(arquivo),
        formato: "video",
        tipo: "video",
      }
    })

  return [...imagens, ...videos].sort(ordenar)
}

function main() {
  const forcar = process.argv.includes("--forcar") || process.argv.includes("--force")

  if (fs.existsSync(SAIDA) && !forcar) {
    console.error("")
    console.error(`O arquivo ja existe e NAO foi tocado:`)
    console.error(`  ${path.relative(RAIZ, SAIDA)}`)
    console.error("")
    console.error("Se as correcoes manuais dele podem ser perdidas, mova ou copie o arquivo antes.")
    console.error("Para regerar por cima mesmo assim:")
    console.error("  node scripts/gerar-manifesto-galeria.mjs --forcar")
    console.error("")
    process.exitCode = 1
    return
  }

  const itens = montarItens()
  if (itens.length === 0) {
    console.error("Nenhum arquivo encontrado em public/demo-marketing. Nada foi gravado.")
    process.exitCode = 1
    return
  }

  fs.mkdirSync(path.dirname(SAIDA), { recursive: true })
  fs.writeFileSync(SAIDA, JSON.stringify(itens, null, 2) + "\n", "utf8")

  const porFormato = itens.reduce((acc, item) => {
    acc[item.formato] = (acc[item.formato] ?? 0) + 1
    return acc
  }, {})
  const porMes = itens.reduce((acc, item) => {
    acc[item.mes] = (acc[item.mes] ?? 0) + 1
    return acc
  }, {})

  console.log("")
  console.log(`Gravado: ${path.relative(RAIZ, SAIDA)}`)
  console.log(`Total de pecas: ${itens.length}`)
  console.log("")
  console.log("Contagem por formato:")
  for (const formato of ["feed", "carrossel", "story", "capa", "video"]) {
    if (porFormato[formato]) console.log(`  ${formato.padEnd(10)} ${porFormato[formato]}`)
  }
  console.log("")
  console.log("Contagem por mes:")
  for (const mes of MESES) {
    if (porMes[mes]) console.log(`  ${mes.padEnd(10)} ${porMes[mes]}`)
  }
  console.log("")
}

main()
