import { on, type Handle } from "remix/component"
import {
  createRating,
  createRatingController,
  ratingItemValues,
} from "@ui-sdk/remix/rating"
import { Star } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createRatingController()
  let value: number | null = 4

  const rating = createRating(handle, {
    value,
    controller,
    onValueChange(next, details) {
      value = next
      handle.update()
      log(`value: ${next} (${details.reason})`)
    },
  })

  return () => {
    rating.setOptions({ value })
    return (
      <div>
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.setValue(null)
            })}
          >
            Clear Rating
          </button>
        </div>
        <div aria-label="Rating" mix={rating}>
          {Array.from({ length: 5 }, (_, at) => {
            const index = at + 1
            return (
              <span key={index} mix={rating.item({ index })}>
                <Icon icon={Star} />
                {ratingItemValues(index, 1).map((value) => (
                  <button key={value} mix={rating.radio(String(value))} />
                ))}
              </span>
            )
          })}
        </div>
      </div>
    )
  }
}

export { Example }
