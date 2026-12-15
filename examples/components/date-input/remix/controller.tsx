import {
  createDateInputController,
  createDateInput,
} from "@ui-sdk/remix/date-input"
import { createField } from "@ui-sdk/remix/field"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const publish = createDateInputController()
  const field = createField(handle)
  const input = createDateInput(handle, {
    controller: publish,
  })
  return () => {
    const root = input.root()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              publish.setValue("2026-12-25")
            })}
          >
            Christmas
          </button>
          <button
            type="button"
            mix={on("click", () => {
              publish.focus("year")
            })}
          >
            Edit Year
          </button>
          <button
            type="button"
            mix={on("click", () => {
              publish.clear()
            })}
          >
            Clear
          </button>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Publish on</label>
            <div mix={root}>
              {root.state.segments.map((segment) => {
                const mix = input.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <input.FormInput />
            </div>
          </field.Context>
        </div>
      </div>
    )
  }
}

export { Example }
