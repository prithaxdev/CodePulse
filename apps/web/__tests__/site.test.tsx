import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { AlgorithmExplorer } from "@/components/site/algorithm-explorer"
import { ReviewDemo } from "@/components/site/demos"
import { FeaturePicker } from "@/components/site/feature-picker"
import { MemoryField } from "@/components/site/memory-field"
import { Reveal } from "@/components/site/reveal"
import { algorithmSources } from "@/lib/algorithm-sources"
import { highlightLine } from "@/lib/highlight-python"

// jsdom has no canvas or observers to paint with.
vi.mock("@/lib/grain/engine", async (original) => ({
  ...(await original<typeof import("@/lib/grain/engine")>()),
  mount: () => () => {},
}))

let look: IntersectionObserverCallback = () => {}
vi.stubGlobal(
  "IntersectionObserver",
  class {
    observe = vi.fn()
    unobserve = vi.fn()
    disconnect = vi.fn()
    constructor(callback: IntersectionObserverCallback) {
      look = callback
    }
  }
)

describe("MemoryField", () => {
  const slider = () => screen.getByRole("slider")

  it("steps by whole days with the arrow keys and stops at both ends", () => {
    render(<MemoryField />)
    expect(slider()).toHaveAttribute(
      "aria-valuetext",
      expect.stringMatching(/^Day 18:/)
    )
    fireEvent.keyDown(slider(), { key: "ArrowRight" })
    expect(slider().getAttribute("aria-valuetext")).toMatch(/^Day 19:/)

    fireEvent.change(slider(), { target: { value: 1000 } })
    fireEvent.keyDown(slider(), { key: "ArrowRight" })
    expect(slider().getAttribute("aria-valuetext")).toMatch(/^Day 90:/)

    fireEvent.change(slider(), { target: { value: 0 } })
    fireEvent.keyDown(slider(), { key: "ArrowLeft" })
    expect(slider().getAttribute("aria-valuetext")).toMatch(/^Day 0:/)
  })

  it("visits every day once going up, and marks review days", () => {
    render(<MemoryField />)
    fireEvent.change(slider(), { target: { value: 0 } })
    for (let day = 1; day <= 26; day++) {
      fireEvent.keyDown(slider(), { key: "ArrowRight" })
      expect(slider().getAttribute("aria-valuetext")).toMatch(
        new RegExp(`^Day ${day}:`)
      )
    }
    expect(screen.getByText("Day 26, reviewed")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Without review" }))
    expect(screen.queryByText("Day 26, reviewed")).not.toBeInTheDocument()
  })
})

it("Reveal hides only what is below the screen, and shows it once reached", () => {
  render(
    <>
      <Reveal>On screen</Reveal>
      <Reveal>Below</Reveal>
    </>
  )
  const seen = (text: string, top: number, isIntersecting: boolean) =>
    ({
      target: screen.getByText(text),
      isIntersecting,
      boundingClientRect: { top },
    }) as unknown as IntersectionObserverEntry
  const observer = {} as IntersectionObserver

  look([seen("On screen", 10, true), seen("Below", 5000, false)], observer)
  expect(screen.getByText("On screen")).not.toHaveAttribute("data-reveal")
  expect(screen.getByText("Below")).toHaveAttribute("data-reveal", "waiting")

  look([seen("Below", 600, true)], observer)
  expect(screen.getByText("Below")).toHaveAttribute("data-reveal", "shown")
})

it("ReviewDemo says what each rating leads to", async () => {
  render(<ReviewDemo />)
  await userEvent.click(screen.getByRole("button", { name: /Forgot/ }))
  expect(screen.getByRole("button", { name: /Forgot/ })).toHaveAttribute(
    "aria-pressed",
    "true"
  )
  expect(screen.getByText(/Back tomorrow/)).toBeInTheDocument()
})

it("FeaturePicker opens one feature at a time", async () => {
  render(<FeaturePicker />)
  await userEvent.click(
    screen.getByRole("button", { name: "No duplicate clutter" })
  )
  const open = screen
    .getAllByRole("button", { expanded: true })
    .map((button) => button.textContent)
  expect(open).toEqual(["No duplicate clutter"])
  expect(screen.getByText(/92% similar/)).toBeInTheDocument()
})

it("AlgorithmExplorer opens on the linked algorithm and switches", async () => {
  render(<AlgorithmExplorer initialId="graph" />)
  expect(screen.getByText(/build_dependency_graph/)).toBeInTheDocument()
  await userEvent.click(screen.getByRole("button", { name: /^TF-IDF/ }))
  expect(
    screen.getByRole("region", { name: "TF-IDF source code" })
  ).toHaveTextContent("def tokenize")
})

it("highlighting never changes the code", () => {
  for (const line of algorithmSources.flatMap((s) => s.code.split("\n"))) {
    expect(
      highlightLine(line)
        .map((part) => part.text)
        .join("")
    ).toBe(line)
  }
})
