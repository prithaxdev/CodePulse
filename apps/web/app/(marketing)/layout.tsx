import { fleckFonts } from "@/app/fonts"
import { Closing } from "@/components/site/closing"
import { SiteNav } from "@/components/site/site-nav"
import { cn } from "@/lib/utils"

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={cn("fk", fleckFonts)}>
      <SiteNav />
      {children}
      <Closing />
    </div>
  )
}
