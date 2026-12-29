import Link from "next/link"
import { fleckFonts } from "@/app/fonts"
import { Logo } from "@/components/brand/logo"
import { Grain } from "@/components/site/grain"
import { cn } from "@/lib/utils"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "fk grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]",
        fleckFonts
      )}
    >
      <main className="flex flex-col justify-between gap-16 px-[clamp(20px,4vw,56px)] pt-7 pb-10">
        <Link href="/" className="inline-flex min-h-11 items-center self-start">
          <Logo className="h-6 w-auto" />
        </Link>
        {children}
        <p className="body-s muted">
          Spaced repetition for the code you learn.
        </p>
      </main>
      <aside className="flex min-h-115 flex-col bg-(--panel)">
        <p className="display-s p-[clamp(32px,4vw,56px)]">
          Save once. Review smart. <span className="soft">Never forget.</span>
        </p>
        <div className="relative min-h-80 flex-1">
          <Grain art="memory" className="cp-draw" />
        </div>
      </aside>
    </div>
  )
}
