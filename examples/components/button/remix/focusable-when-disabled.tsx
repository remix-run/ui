import { on, type Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const input = createInput(handle)
  const publish = createButton(handle, {
    disabled: true,
    focusableWhenDisabled: true,
  })
  const hint = `${handle.id}-publish-hint`

  return () => {
    const title = input.state.value
    const ready = title.trim() !== ""
    publish.setOptions({
      disabled: !ready,
      focusableWhenDisabled: true,
    })
    return (
      <div data-slot="stack">
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Title</label>
            <input mix={input} />
          </field.Context>
        </div>
        <div data-slot="row">
          <button
            aria-describedby={hint}
            mix={[
              publish,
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
