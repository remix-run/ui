// @vitest-environment jsdom
import { expect, test } from "vitest"
import { rating } from "../src/components/rating/rating"
import { bind } from "../src/foundation/kernel/part"
import { createAgent } from "../src/page/agent/agent"

test("keyed stars do not limit a rating to whole scores", async () => {
  const score = rating({ id: "score", step: 0.5 })
  const root = document.body.appendChild(document.createElement("div"))
  root.setAttribute("aria-label", "Score")
  const star = root.appendChild(document.createElement("span"))
  star.textContent = "Empty"
  const unbind = bind(score.part("root"), root)
  const props = { id: "1", index: 1 }
  const remove = bind(score.part("item", props), star)
  try {
    const agent = createAgent()
    const [field] = agent.snapshot()
    expect(field.items).toBeUndefined()
    const result = await agent.act({
      steps: [{ ref: field.ref, action: "setValue", args: [0.5] }],
    })
    expect(result.ok).toBe(true)
    expect(score.api.getValue()).toBe(0.5)
  } finally {
    remove()
    unbind()
    score.destroy()
    root.remove()
  }
})
