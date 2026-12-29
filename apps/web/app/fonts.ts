import { DM_Mono, Host_Grotesk, Source_Sans_3 } from "next/font/google"
import { cn } from "@/lib/utils"

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
})
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
})
const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: "400",
})

/** Fonts for the public pages. Goes on the element that wears `.fk`. */
export const fleckFonts = cn(
  hostGrotesk.variable,
  sourceSans.variable,
  dmMono.variable
)
