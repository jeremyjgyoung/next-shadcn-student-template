import { Geist, Geist_Mono } from "next/font/google"
import "../styles/globals.css"
import { Providers } from "@/components/providers"
import { NavBar } from "@/components/nav-bar"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata = {
  title: "shadcn demos",
  description: "Simple shadcn component demos",
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground">
        <Providers>
          <NavBar />
          <main className="mx-auto w-full max-w-6xl px-4 pb-10 pt-14 md:px-6 md:pt-16">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}
