import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Playfair_Display } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Abogado Freelancer - Asesoría Legal Profesional | Consulta Gratuita",
  description:
    "Abogado freelancer especializado en derecho civil, laboral y penal. Primera consulta gratuita. 15+ años de experiencia y 300+ casos exitosos. Contacta por WhatsApp.",
  keywords:
    "abogado freelancer, asesoría legal, derecho civil, derecho laboral, derecho penal, consulta gratuita, abogado, servicios legales, defensa legal, casos exitosos",
  generator: "v0.app",
  openGraph: {
    title: "Abogado Freelancer - Asesoría Legal Profesional",
    description: "Especialista en derecho civil, laboral y penal. Primera consulta gratuita. 15+ años de experiencia.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abogado Freelancer - Asesoría Legal Profesional",
    description: "Especialista en derecho civil, laboral y penal. Primera consulta gratuita.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${playfair.variable}`}>{children}</body>
    </html>
  )
}
