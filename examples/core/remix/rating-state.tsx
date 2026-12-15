import { on, type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"
import { rating } from "../rating-stages/state"

const createRating = bindPrimitive(rating)

function Example(handle: Handle) {
  const stars = createRating(handle)
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          data-size="sm"
          mix={on("click", (event) => {
            stars.api.rate(3, event)
          })}
        >
          Set to 3
        </button>
        <button
          type="button"
          data-size="sm"
          mix={on("click", (event) => {
            stars.api.rate(0, event)
          })}
        >
          Reset
        </button>
      </div>
      <div data-slot="rating-readout">
        <output data-slot="rating-value" data-value aria-label="Rating">
          {stars.state.value}
        </output>
        <span data-slot="hint">Rating</span>
      </div>
    </div>
  )
}

export { Example }
