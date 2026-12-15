import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  let value: string | null = "2026-11-02"
  function setValue(next: typeof value) {
    value = next
    handle.update()
  }
  const field = createField(handle)

  const input = createDateInput(handle, {
    value,
    onValueChange: (next) => {
      setValue(next)
      log(`Due date ${next ?? "empty"}`)
    },
  })
  return () => {
    input.setOptions({ value })
    const root = input.root()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              setValue(null)
            })}
          >
            Clear
          </button>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Due date</label>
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
