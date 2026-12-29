import { afterEach, beforeEach, expect, it } from "vitest"
import { watchJumps } from "@/lib/smooth-jumps"

const jumping = () => document.documentElement.hasAttribute("data-jumping")
let stop: () => void

function click(href: string) {
  document.body.innerHTML = `<a href="${href}"><span>Go</span></a>`
  const link = document.querySelector("a")!
  link.addEventListener("click", (event) => event.preventDefault())
  document.querySelector("span")!.click()
}

beforeEach(() => {
  stop = watchJumps()
})
afterEach(() => stop())

it("glides only for links within the page", () => {
  click("#how")
  expect(jumping()).toBe(true)
  click("/features")
  expect(jumping()).toBe(false)
  click("/features#how")
  expect(jumping()).toBe(false)
})

it("goes back at once", () => {
  click("#how")
  window.dispatchEvent(new PopStateEvent("popstate"))
  expect(jumping()).toBe(false)
})
