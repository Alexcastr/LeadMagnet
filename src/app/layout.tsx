import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/layout/Providers"
import { Sidebar } from "@/components/layout/Sidebar"
import { MobileHeader } from "@/components/layout/MobileHeader"

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lead-magnet.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LeadMagnet | CRM para Creadores Digitales",
    template: "%s | LeadMagnet",
  },
  description: "Dashboard CRM para gestionar leads, analizar embudos y generar insights con IA.",
  applicationName: "LeadMagnet",
  authors: [{ name: "One Million Copy SAS" }],
  creator: "One Million Copy SAS",
  publisher: "One Million Copy SAS",
  keywords: [
    "crm leads",
    "dashboard leads",
    "embudo de ventas",
    "marketing digital",
    "next.js crm",
    "lead management",
  ],
  alternates: {
    canonical: "/dashboard",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/dashboard",
    title: "LeadMagnet | CRM para Creadores Digitales",
    description: "Gestiona leads, visualiza métricas clave y obtiene recomendaciones con IA.",
    siteName: "LeadMagnet",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "LeadMagnet - CRM para creadores digitales",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LeadMagnet | CRM para Creadores Digitales",
    description: "Gestiona leads, visualiza métricas clave y obtiene recomendaciones con IA.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "business",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background min-h-screen" suppressHydrationWarning>
        <Providers>
          <Sidebar />
          <MobileHeader />
          <main id="main-content" className="lg:pl-60 pt-14 lg:pt-0 min-h-screen" role="main">
            <section className="p-6 max-w-7xl mx-auto" aria-label="Contenido principal">
              {children}
            </section>
          </main>
        </Providers>
      </body>
    </html>
  )
}
