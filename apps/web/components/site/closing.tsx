import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { Grain } from "./grain"
import { Reveal } from "./reveal"

/** The one dark band: the last line of every public page, and the footer. */
export function Closing() {
  return (
    <div className="fk-night bg-(--night) text-(--on-night)">
      <section
        aria-labelledby="closing"
        className="cp-wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-8 pt-18 md:pt-25"
      >
        <Reveal>
          <h2 id="closing" className="display-l max-w-[12em]">
            You’re going to forget what you learned today.
          </h2>
        </Reveal>
        <Reveal className="grid max-w-90 gap-6">
          <p className="body-l text-(--on-night-muted)">
            Unless you review it tomorrow. CodePulse makes sure you do.
          </p>
          <div className="grid justify-items-start gap-3">
            <Link className="fk-btn fk-btn--paper" href="/sign-up">
              Start building your memory
            </Link>
            <p className="body-s text-(--on-night-muted)">
              Free forever for students. No credit card. No nonsense.
            </p>
          </div>
        </Reveal>
      </section>
      <div className="relative mt-10 h-65 md:h-85">
        <Grain art="forgetting" />
      </div>
      <footer className="cp-wrap body-s flex flex-wrap items-center gap-x-8 gap-y-2 pt-7 pb-8">
        <Link href="/" className="inline-flex min-h-11 items-center">
          <Logo className="h-5 w-auto md:h-6" />
        </Link>
        <span className="text-(--on-night-muted)">
          Spaced repetition for the code you learn.
        </span>
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-8 md:ml-auto [&_a]:py-3 [&_a:hover]:text-(--on-night-muted)"
        >
          <Link href="/#how">How it works</Link>
          <Link href="/features">Features</Link>
          <Link href="/algorithms">Algorithms</Link>
        </nav>
        <span className="text-(--on-night-muted)">
          © CodePulse. Built by Pritha.
        </span>
      </footer>
    </div>
  )
}
