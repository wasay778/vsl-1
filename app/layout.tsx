import type { Metadata } from 'next'
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Premium VSL Portfolio | Advanced Design & Animation",
  description:
    "Modern video sales letter portfolio with cutting-edge GSAP animations, glassmorphism, and premium design aesthetics",
  generator: "v0.app",
  icons: {
    icon: "https://img.icons8.com/fluency/96/000000/video-playlist.png",
    apple: "https://img.icons8.com/fluency/96/000000/video-playlist.png",
    shortcut: "https://img.icons8.com/fluency/96/000000/video-playlist.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js" defer></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js" defer></script>
      </head>
      <body className={`${_spaceGrotesk.className} antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
