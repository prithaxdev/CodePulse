import Link from "next/link"
import { ReviewDemo } from "@/components/site/demos"
import { FeaturePicker } from "@/components/site/feature-picker"
import { Grain } from "@/components/site/grain"
import { Hero } from "@/components/site/hero"
import { Reveal } from "@/components/site/reveal"
import { Stage } from "@/components/site/stage"
import { algorithmSources } from "@/lib/algorithm-sources"

// What sm2.py returns for a new snippet rated Easy every time.
const SCHEDULE = [
  { day: 4, wait: 4 },
  { day: 10, wait: 6 },
  { day: 26, wait: 16 },
  { day: 71, wait: 45 },
]

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="cp-wrap">
        <Reveal className="flex flex-wrap justify-between gap-x-10 gap-y-6 pt-16 pb-18 md:pt-21 md:pb-25">
          <h2 className="heading-l max-w-[9em]">
            Most of it is gone by tomorrow.
          </h2>
          <p className="title-l max-w-[27em]">
            Ebbinghaus measured it: without review, memory drops off a cliff
            within a day and settles near a fifth.{" "}
            <span className="soft">
              CodePulse queues a new snippet for the day you save it, then
              brings it back after 4, 6, 16 and 45 days while you keep rating it
              Easy. Each review flattens the curve.
            </span>
          </p>
        </Reveal>
      </section>

      <HowItWorks />
      <FeaturePicker />

      <section className="cp-wrap">
        <div className="cp-chapter">
          <Reveal className="fk-head mb-10">
            <h2 className="display-s">
              Built from scratch. <span className="soft">No black boxes.</span>
            </h2>
            <p className="body-l muted max-w-[24em]">
              Eight algorithms, no libraries.{" "}
              <Link className="fk-link ml-1 min-h-7" href="/algorithms">
                Read the code
              </Link>
            </p>
          </Reveal>
          <ul className="cp-plates">
            {algorithmSources.map(({ id, name, purpose }) => (
              <li key={id}>
                <Reveal>
                  <Link className="cp-plate" href={`/algorithms?show=${id}`}>
                    <span className="cp-plate-art">
                      <Grain art={id} />
                    </span>
                    <span className="title-s">{name}</span>
                    <span className="body-s muted">{purpose}</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cp-wrap">
        <div className="cp-chapter">
          <Reveal className="flex flex-wrap justify-between gap-x-15 gap-y-7">
            <h2 className="heading-l max-w-[8em] flex-[1_1_260px]">
              Why CodePulse exists
            </h2>
            <div className="grid max-w-210 flex-[2.2_1_300px] gap-7">
              <p className="heading-m">
                I kept re-Googling the same things: the flex trick for centering
                a div, the cleanup in a useEffect, the git command that undoes
                the last commit. I had learned each one, more than once.
              </p>
              <p className="title-m muted max-w-[32em]">
                So I built the tool I wanted. Save the snippet once, and let the
                schedule bring it back right before it slips. I wrote every
                algorithm behind it from scratch, so I can explain every number
                it shows you.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

function HowItWorks() {
  return (
    <section id="how" className="cp-wrap">
      <div className="cp-chapter">
        <Reveal className="fk-head mb-10">
          <h2 className="display-s">
            Save once. Review smart. <span className="soft">Never forget.</span>
          </h2>
          <p className="body-l muted max-w-[24em]">
            You do the saving and the rating. Working out when to review is the
            algorithm’s job.
          </p>
        </Reveal>
        <ol className="grid gap-x-5 gap-y-12 lg:grid-cols-[1fr_1.2fr_1.45fr] [&>li]:min-w-0">
          <li>
            <Reveal>
              <Stage art="faded" className="mb-5 min-h-90 p-7 md:min-h-100">
                <div className="fk-window max-w-130" inert>
                  <div className="fk-window-bar">
                    <span>New snippet</span>
                    <span className="fk-chip">TypeScript</span>
                  </div>
                  <pre className="fk-code fk-code--s">
                    <span className="k">return</span>
                    {" () =>\n  "}
                    <span className="f">clearInterval</span>(id)
                  </pre>
                  <div className="grid gap-3.5 px-4 pb-4">
                    <p className="border-t border-(--line) pt-3">
                      <span className="soft">What I learned</span>
                      <br />
                      Clear the timer when the component unmounts.
                    </p>
                    <button type="button" className="fk-btn fk-btn--primary">
                      Save snippet
                    </button>
                  </div>
                </div>
              </Stage>
              <Step title="Save your snippet">
                Paste the code and a line on what you learned. The language is
                detected as you paste.
              </Step>
            </Reveal>
          </li>
          <li>
            <Reveal>
              <Stage art="warming" className="mb-5 min-h-90 p-7 md:min-h-100">
                <div className="fk-window max-w-90">
                  <div className="fk-window-bar">
                    <span>Reviews ahead</span>
                    <span className="soft">Rated Easy</span>
                  </div>
                  {SCHEDULE.map(({ day, wait }) => (
                    <div key={day} className="fk-row">
                      <strong>Day {day}</strong>
                      <span className="soft">{wait} days later</span>
                    </div>
                  ))}
                </div>
              </Stage>
              <Step title="SM-2 schedules your review">
                SM-2 picks the day each snippet comes back, and a daily email
                tells you when reviews are due.
              </Step>
            </Reveal>
          </li>
          <li>
            <Reveal>
              <Stage
                art="remembered"
                className="mb-5 min-h-90 p-7 md:min-h-100"
              >
                <div className="w-full max-w-130">
                  <ReviewDemo />
                </div>
              </Stage>
              <Step title="Rate and retain">
                Rate each card Forgot, Hard or Easy. Forgot brings it back
                tomorrow; Easy pushes it further out each time.
              </Step>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  )
}

function Step({ title, children }: { title: string; children: string }) {
  return (
    <>
      <h3 className="title-l mb-2">{title}</h3>
      <p className="body-m muted max-w-[29em]">{children}</p>
    </>
  )
}
