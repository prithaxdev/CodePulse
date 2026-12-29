"use client"

import Link from "next/link"
import { useState, type ComponentType } from "react"
import { FEATURES, type FeatureId } from "@/lib/features"
import {
  DuplicateDemo,
  ReviewDemo,
  SearchDemo,
  ThreadDemo,
  TopicsDemo,
} from "./demos"
import { Reveal } from "./reveal"
import { Stage } from "./stage"

const DEMOS: Record<FeatureId, ComponentType> = {
  review: ReviewDemo,
  search: SearchDemo,
  duplicate: DuplicateDemo,
  topics: TopicsDemo,
  thread: ThreadDemo,
}
const IDS = Object.keys(FEATURES) as FeatureId[]

/** Five features, one large stage. The chosen one explains itself. */
export function FeaturePicker() {
  const [picked, setPicked] = useState<FeatureId>("search")
  const Demo = DEMOS[picked]

  return (
    <section className="cp-wrap">
      <div className="cp-chapter grid gap-x-15 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <Reveal className="flex max-w-130 flex-col justify-between gap-10">
          <h2 className="display-s">
            Everything your memory needs.{" "}
            <span className="soft">Nothing it doesn’t.</span>
          </h2>
          <div>
            {IDS.map((id) => {
              const open = id === picked
              return (
                <div key={id} className="border-t border-(--line-list)">
                  <h3>
                    <button
                      type="button"
                      className="cp-pick title-m pb-2"
                      aria-expanded={open}
                      aria-controls={`feature-${id}`}
                      onClick={() => setPicked(id)}
                    >
                      {FEATURES[id].name}
                    </button>
                  </h3>
                  <div
                    id={`feature-${id}`}
                    className="cp-answer"
                    data-open={open}
                    aria-hidden={!open}
                  >
                    <div>
                      <p className="body-m muted max-w-[30em]">
                        {FEATURES[id].text}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
            <Link className="fk-link mt-3" href="/features">
              See every feature
            </Link>
          </div>
        </Reveal>
        <Reveal className="grid">
          <Stage art={FEATURES[picked].art} className="min-h-90 md:min-h-150">
            <div
              key={picked}
              className="w-full max-w-130 animate-in duration-150 fade-in"
            >
              <Demo />
            </div>
          </Stage>
        </Reveal>
      </div>
    </section>
  )
}
