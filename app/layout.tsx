import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geistSans = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: {
    default: "SDA Evangelism Department System",
    template: "%s | SDA Evangelism"
  },
  description: "Modern church management system for cell groups, outreach, and discipleship tracking. Built to empower ministry leaders.",
  generator: "Baliddawa Allan",
  applicationName: "SDA Evangelism System",
  authors: [{ name: "Baliddawa Allan", url: "https://github.com/Allanella" }],
  creator: "Baliddawa Allan",
  publisher: "Baliddawa Allan",
  manifest: "/manifest.json",
  keywords: ["church management", "evangelism", "cell groups", "discipleship", "SDA"],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SDA Evangelism",
    startupImage: [
      {
        url: "/apple-icon.png",
        media: "(device-width: 768px) and (device-height: 1024px)",
      },
    ],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
        sizes: "32x32",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
        sizes: "32x32",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: [
      {
        url: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    title: "SDA Evangelism Department System",
    description: "Modern church management system for cell groups and outreach",
    siteName: "SDA Evangelism",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#4f46e5" },
    { media: "(prefers-color-scheme: dark)", color: "#312e81" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="developer" content="Baliddawa Allan" />
      </head>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 min-h-screen">
        {/* Main Content */}
        <main className="relative">
          {children}
        </main>

        {/* Developer Credit Footer */}
        <footer className="fixed bottom-0 right-0 p-3 text-xs text-slate-500 bg-white/80 backdrop-blur-sm rounded-tl-lg shadow-sm z-50 hover:text-slate-700 transition-colors duration-200">
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline">Developed by</span>
            <span className="font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Baliddawa Allan
            </span>
          </div>
        </footer>

        {/* Analytics */}
        <Analytics />
        
        {/* Service Worker Registration */}
        <script src="/service-worker-register.js" defer />
      </body>
    </html>
  )
}