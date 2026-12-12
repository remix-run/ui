import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createRating } from "@ui-sdk/remix/rating"
import { Star } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const rating = createRating(handle, { name: "stay", required: true })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(`Submitted stay=${new FormData(event.currentTarget).get("stay")}`)
      })}
    >
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Rate your stay</label>
        <div mix={[field.mix.control(), rating.mix.root()]}>
          {[1, 2, 3, 4, 5].map((index) => (
            <span key={index} mix={rating.mix.item({ index })}>
              <Icon icon={Star} />
              <button mix={rating.mix.radio(String(index))} />
              <input mix={rating.mix.input(String(index))} />
            </span>
          ))}
        </div>
      </div>
      <div data-slot="row">
        <button type="submit" data-variant="solid">
          Send Review
        </button>
        <button type="reset">Reset</button>
      </div>
    </form>
  )
}

export { Example }
