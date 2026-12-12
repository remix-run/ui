import { on, type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { Icon } from "../../shared/remix/icon"
import { Star } from "lucide"
import { createChange, definePrimitive } from "@ui-sdk/core"
import { createAgent } from "@ui-sdk/remix/agent"

const rating = definePrimitive({
  name: "rating",
  options: { defaultValue: "number" },
  state: (options: { defaultValue?: number }) => ({
    value: options.defaultValue ?? 0,
  }),
  api: (context) => {
    const change = createChange(context)
    return {
      rate: (value: number, event?: Event) =>
        change("value", value, { reason: "item-press", event }),
    }
  },
  slots: (slot) => ({
    root: slot({ attrs: () => ({ role: "group" }) }),
    star: slot<{ value: string }>({
      props: { value: "string" },
      attrs: (state, part) => ({
        type: "button",
        "aria-pressed": String(Number(part.key) <= state.value),
        "data-filled": Number(part.key) <= state.value ? "" : undefined,
      }),
      press: ({ api, key }, event) => api.rate(Number(key), event),
    }),
  }),
  agent: { actions: ["rate"] },
})

const createRating = createPrimitiveFactory(rating)

function Example(handle: Handle) {
  const agent = createAgent()
  let output = ""
  function show(value: unknown) {
    output = JSON.stringify(value, null, 2)
    handle.update()
  }
  const stars = createRating(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="stack">
      <div aria-label="Your rating" mix={stars.mix.root()}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
            mix={stars.mix.star(String(star))}
          >
            <Icon icon={Star} />
          </button>
        ))}
      </div>
      <div data-slot="row">
        <button
          type="button"
          mix={on("click", () => {
            show(
              agent.snapshot().filter((entry) => entry.component === "rating")
            )
          })}
        >
          Read the page
        </button>
        <button
          type="button"
          data-variant="solid"
          mix={on("click", async () => {
            show(
              await agent.act({
                steps: [{ ref: "Your rating", action: "rate", args: [4] }],
              })
            )
          })}
        >
          Ask for 4 stars
        </button>
      </div>
      {output && (
        <pre role="status" data-slot="log">
          {output}
        </pre>
      )}
    </div>
  )
}

export { Example }
