import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRating } from "@ui-sdk/remix/rating"
import { Star } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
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
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Rate your stay</label>
          <div mix={rating}>
            {[1, 2, 3, 4, 5].map((index) => (
              <span key={index} mix={rating.item({ index })}>
                <Icon icon={Star} />
                <button mix={rating.radio(String(index))} />
              </span>
            ))}
            <rating.FormInput />
          </div>
        </field.Context>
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
