import type { Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { Star } from "lucide"
import { Icon } from "../../shared/remix/icon"
import { rating } from "../rating-stages/star"

const createRating = createPrimitiveFactory(rating)

function Example(handle: Handle) {
  const stars = createRating(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="stack">
      <div data-slot="rating-readout">
        <output data-slot="rating-value" data-value aria-label="Rating">
          {stars.state.value}
        </output>
        <span data-slot="hint">Rating</span>
      </div>
      <div aria-label="Rating" mix={stars.mix.root()}>
        <button aria-label="1 star" mix={stars.mix.star("1")}>
          <Icon icon={Star} />
        </button>
      </div>
    </div>
  )
}

export { Example }
