// @vitest-environment jsdom
import { expect, test } from "vitest"
import { renderedAt, rendersInside } from "../src/foundation/platform/platform"

test("portal ancestry stops at a cycle and follows a new parent", () => {
  const outer = document.createElement("div")
  const wrapper = document.createElement("div")
  const first = wrapper.appendChild(document.createElement("div"))
  const second = document.createElement("div")
  document.body.append(outer, wrapper, second)
  try {
    renderedAt(first, () => first)
    expect(rendersInside(outer, first)).toBe(false)
    renderedAt(first, () => undefined)
    renderedAt(wrapper, () => first)
    expect(rendersInside(outer, first)).toBe(false)
    renderedAt(wrapper, () => undefined)
    renderedAt(first, () => second)
    renderedAt(second, () => first)
    expect(rendersInside(outer, first)).toBe(false)
    expect(rendersInside(second, first)).toBe(true)
    renderedAt(second, () => outer)
    expect(rendersInside(outer, first)).toBe(true)
  } finally {
    outer.remove()
    wrapper.remove()
    second.remove()
  }
})
