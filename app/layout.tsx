import type { Metadata } from "next"
import { Inter, Fraunces, Sora } from "next/font/google"
import "./globals.css"
import GoogleAnalytics from "./components/GoogleAnalytics"
import MicrosoftClarity from "./components/MicrosoftClarity"
import AvisoCookies from "./components/AvisoCookies"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
})
const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "700"],
  variable: "--font-sora",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://jpabrahao.com.br"),
  title: {
    default: "JP Abrahão | Sistemas, Automação com IA e Marketing para Pequenas e Médias Empresas",
    template: "%s | JP Abrahão",
  },
  description: "Sistemas internos, automação de processos com IA e marketing de conteúdo para empresas que querem reduzir custo sem contratar mais gente. Diagnóstico gratuito.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "JP Abrahão",
    title: "JP Abrahão",
    description: "Sua empresa não precisa de uma software house. Precisa de resultado.",
    url: "https://jpabrahao.com.br",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JP Abrahão",
    description: "Sua empresa não precisa de uma software house. Precisa de resultado.",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${fraunces.variable} ${sora.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
        <GoogleAnalytics />
        <MicrosoftClarity />
        <AvisoCookies />
      </body>
    </html>
  )
}
