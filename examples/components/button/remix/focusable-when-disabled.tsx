import { on, type Handle } from "@remix-run/component"
import { button } from "@ui-sdk/remix/button"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const input = createInput(handle, { onChange: () => handle.update() })
  const hint = `${handle.id}-publish-hint`

  return () => {
    const title = input.state.value
    const ready = title.trim() !== ""
    return (
      <div data-slot="stack">
        <div mix={field.mix.root()}>
          <label mix={field.mix.label()}>Title</label>
          <input mix={[field.mix.control(), input.mix.root()]} />
        </div>
        <div data-slot="row">
          <button
            aria-describedby={hint}
            mix={[
              button({ disabled: !ready, focusableWhenDisabled: true }),
              on("click", () => {
                if (ready) {
                  log(`Published “${title}”`)
                }
              }),
            ]}
          >
            Publish
          </button>
          <p id={hint} data-slot="hint">
            {ready ? "Ready to publish." : "Add a title to publish."}
          </p>
        </div>
      </div>
    )
  }
}

export { Example }
