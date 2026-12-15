import type { Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"
import { Star } from "lucide"
import { Icon } from "../../shared/remix/icon"
import { rating } from "../rating-stages/focus"

const createRating = bindPrimitive(rating)

function Example(handle: Handle) {
  const stars = createRating(handle)
  return () => (
    <div data-slot="stack">
      <div data-slot="rating-readout">
        <output
          data-slot="rating-value"
          data-value
          aria-label="Rating out of 5"
        >
          {stars.state.value}
        </output>
        <span data-slot="hint">out of 5</span>
      </div>
      <div aria-label="Rating" mix={stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
            mix={stars.star(String(star))}
          >
            <Icon icon={Star} />
          </button>
        ))}
      </div>
    </div>
  )
}

export { Example }
