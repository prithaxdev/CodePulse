import Link from "next/link"
import { MemoryField } from "./memory-field"

export function Hero() {
  return (
    <section>
      <div className="cp-wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-7 pt-[clamp(40px,5vw,72px)] pb-8">
        <h1 className="display-l cp-enter max-w-[9.5em]">
          Stop Googling the same thing twice.
        </h1>
        <div className="grid max-w-[430px] gap-6">
          <p className="body-l muted cp-enter [--i:1]">
            Save code snippets as you learn. CodePulse schedules your reviews
            with the SM-2 algorithm, so you actually remember them.
          </p>
          <div className="cp-enter flex flex-wrap items-center gap-x-5 gap-y-2 [--i:2]">
            <Link className="fk-btn fk-btn--primary" href="/sign-up">
              Start free
            </Link>
            <a className="fk-link" href="#how">
              How it works
            </a>
          </div>
        </div>
      </div>
      <MemoryField />
    </section>
  )
}
