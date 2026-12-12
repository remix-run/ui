import type { Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"
import { Star } from "lucide"
import { Icon } from "../../shared/remix/icon"
import { rating } from "../rating-stages/keyboard"

const createRating = createPrimitiveFactory(rating)

function Example(handle: Handle) {
  let value = 3
  const options = () => ({
    value,
    onValueChange(next: number) {
      value = next
      stars.instance.setOptions({ ...options(), id: stars.instance.id })
    },
  })
  const stars = createRating(handle, {
    ...options(),
    onChange: () => handle.update(),
  })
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
      <div aria-label="Rating" mix={stars.mix.root()}>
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
    </div>
  )
}

export { Example }
