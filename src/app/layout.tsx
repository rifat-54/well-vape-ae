import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Well Vape Official Store | Vape Shop in Ajman & Sharjah, UAE",
  description:
    "Well Vape is an established vape retailer in Ajman, UAE, since 2022, offering a wide range of authentic vaping products & delivery services in the UAE.",

  metadataBase: new URL("https://wellvap.ae"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Well Vape Official Store | Vape Shop in Ajman & Sharjah, UAE",
    description:
      "Well Vape is an established vape retailer in Ajman, UAE, since 2022, offering a wide range of authentic vaping products & delivery services in the UAE.",
    url: "https://wellvap.ae/",
    siteName: "Well Vape",
    locale: "en_AE",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
