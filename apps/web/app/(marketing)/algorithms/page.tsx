import type { Metadata } from "next"
import { AlgorithmExplorer } from "@/components/site/algorithm-explorer"
import { algorithmSources } from "@/lib/algorithm-sources"

export const metadata: Metadata = {
  title: "Algorithms | CodePulse",
  description:
    "The eight algorithms behind CodePulse, written from scratch in plain Python. Read the code that runs each one.",
}

export default async function AlgorithmsPage({
  searchParams,
}: {
  searchParams: Promise<{ show?: string | string[] }>
}) {
  const { show } = await searchParams
  const { id } =
    algorithmSources.find((source) => source.id === show) ?? algorithmSources[0]

  return (
    <main className="cp-wrap">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7 pt-[clamp(40px,5vw,72px)] pb-14">
        <h1 className="display-m cp-enter">
          Built from scratch.
          <br />
          <span className="soft">No black boxes.</span>
        </h1>
        <p className="body-l muted cp-enter max-w-[430px] [--i:1]">
          Eight algorithms in plain Python: no scikit-learn, no NLTK, no numpy,
          no pre-trained models. Pick one to read the code that runs it.
        </p>
      </div>
      <AlgorithmExplorer key={id} initialId={id} />
    </main>
  )
}
