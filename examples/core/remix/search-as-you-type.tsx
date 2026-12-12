import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { isComposing } from "@ui-sdk/core"
import { useLog } from "../../shared/remix/log"

function Example(handle: Handle) {
  const field = createField(handle)
  const log = useLog(handle)
  let handled = true
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <input
            type="checkbox"
            checked={handled}
            mix={on("change", (event) => {
              handled = event.currentTarget.checked
              handle.update()
            })}
          />
          Wait for the input method
        </label>
      </div>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Search</label>
        <input
          type="search"
          placeholder="Type a city…"
          mix={[
            field.mix.control(),
            on("input", (event) => {
              if (!handled || !isComposing(event)) {
                log(`Search “${event.currentTarget.value}”`)
              }
            }),
            on("compositionend", (event) => {
              if (handled) {
                log(`Search “${event.currentTarget.value}”`)
              }
            }),
          ]}
        />
      </div>
    </div>
  )
}

export { Example }
