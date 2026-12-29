import type { Metadata } from "next"
import type { ReactNode } from "react"
import {
  DuplicateDemo,
  ReviewDemo,
  SearchDemo,
  ThreadDemo,
  TopicsDemo,
} from "@/components/site/demos"
import { Grain } from "@/components/site/grain"
import { Reveal } from "@/components/site/reveal"
import { Stage } from "@/components/site/stage"
import { FEATURES } from "@/lib/features"

export const metadata: Metadata = {
  title: "Features | CodePulse",
  description:
    "Spaced repetition, search by relevance, duplicate detection, automatic topics and thread drafts for the code you learn.",
}

const SMALL_THINGS = [
  {
    name: "Language auto-detect",
    text: "Paste code and the language fills itself in. Nine languages.",
  },
  {
    name: "Prerequisite links",
    text: "Each snippet lists what it builds on and what needs it.",
  },
  {
    name: "Daily reminder",
    text: "One email on the days you have reviews due.",
  },
  {
    name: "Export anytime",
    text: "Every snippet and review, downloaded as JSON.",
  },
]

export default function FeaturesPage() {
  const { review, search, duplicate, topics, thread } = FEATURES

  return (
    <main className="cp-wrap">
      <h1 className="display-m cp-enter max-w-[11em] pt-[clamp(40px,5vw,72px)] pb-14">
        Everything your memory needs.{" "}
        <span className="soft">Nothing it doesn’t.</span>
      </h1>

      <section className="cp-enter-block pb-18 [--i:1] md:pb-25">
        <Stage art={review.art} className="min-h-90 md:min-h-135">
          <Demo>
            <ReviewDemo />
          </Demo>
        </Stage>
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 pt-7">
          <h2 className="heading-l">{review.name}</h2>
          <div className="grid max-w-140 gap-3.5">
            <p className="body-l muted">{review.text}</p>
            <span className="code-s soft">{review.file}</span>
          </div>
        </div>
      </section>

      <div className="grid gap-x-5 gap-y-16 pb-18 md:pb-25 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section>
          <Reveal className="flex flex-col gap-3.5">
            <Stage art={search.art} className="mb-3.5 min-h-90 md:min-h-110">
              <Demo>
                <SearchDemo />
              </Demo>
            </Stage>
            <Words {...search} />
          </Reveal>
        </section>
        <section>
          <Reveal className="flex flex-col gap-3.5">
            <Stage art={duplicate.art} className="mb-3.5 min-h-90 md:min-h-110">
              <Demo>
                <DuplicateDemo />
              </Demo>
            </Stage>
            <Words {...duplicate} />
          </Reveal>
        </section>
      </div>

      <section className="cp-chapter grid items-center gap-x-15 gap-y-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Reveal className="relative h-[clamp(300px,38vw,520px)]">
          <Grain art="clustering" />
        </Reveal>
        <Reveal className="flex flex-col gap-3.5">
          <Words {...topics} />
          <div className="max-w-130 pt-5">
            <TopicsDemo />
          </div>
        </Reveal>
      </section>

      <section className="cp-chapter grid items-center gap-x-15 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
        <Reveal className="flex flex-col gap-3.5">
          <Words {...thread} />
        </Reveal>
        <Reveal>
          <Stage art={thread.art} className="min-h-90 md:min-h-120">
            <Demo>
              <ThreadDemo />
            </Demo>
          </Stage>
        </Reveal>
      </section>

      <section className="cp-chapter">
        <Reveal>
          <h2 className="heading-l mb-10">And the small things</h2>
          <ul className="grid gap-x-15 md:grid-cols-2">
            {SMALL_THINGS.map(({ name, text }) => (
              <li
                key={name}
                className="title-m border-t border-(--line-list) py-5"
              >
                {name} <span className="muted">{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </main>
  )
}

function Demo({ children }: { children: ReactNode }) {
  return <div className="w-full max-w-130">{children}</div>
}

function Words({
  name,
  text,
  file,
}: {
  name: string
  text: string
  file: string
}) {
  return (
    <>
      <h2 className="heading-l">{name}</h2>
      <p className="body-l muted max-w-[28em]">{text}</p>
      <span className="code-s soft">{file}</span>
    </>
  )
}
