import { on, type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { rating } from "../rating-stages/state"

const createRating = createPrimitiveFactory(rating)

function Example(handle: Handle) {
  const stars = createRating(handle, { onChange: () => handle.update() })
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
