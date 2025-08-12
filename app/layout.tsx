import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "Omoyele Samuel - Software Engineer Portfolio",
  description:
    "Full-stack software engineer specializing in React and Python. View my projects, skills, and experience.",
  generator: "v0.dev",
  keywords: ["software engineer", "react developer", "python developer", "full-stack developer", "portfolio"],
  authors: [{ name: "Omoyele Samuel" }],
  openGraph: {
    title: "Omoyele Samuel - Software Engineer Portfolio",
    description: "Full-stack software engineer specializing in React and Python",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
