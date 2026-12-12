import { on, type Handle } from "@remix-run/component"
import {
  createRating,
  createRatingController,
  ratingItemValues,
} from "@ui-sdk/remix/rating"
import { Star } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createRatingController()
  let value: number | null = 4
  const options = () => ({
    value,
    controller,
    onValueChange(next: number | null, details: { reason: string }) {
      value = next
      rating.instance.setOptions({ ...options(), id: rating.instance.id })
      log(`value: ${next} (${details.reason})`)
    },
  })
  const rating = createRating(handle, options())

  return () => (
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
      <div aria-label="Rating" mix={rating.mix.root()}>
        {Array.from({ length: 5 }, (_, at) => {
          const index = at + 1
          return (
            <span key={index} mix={rating.mix.item({ index })}>
              <Icon icon={Star} />
              {ratingItemValues(index, 1).map((value) => (
                <button key={value} mix={rating.mix.radio(String(value))} />
              ))}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export { Example }
