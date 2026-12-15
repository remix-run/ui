import type { Handle } from "remix/component"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const date = createDateInput(handle, {
    defaultValue: "2026-11-02",
  })

  return () => {
    const root = date.root()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Start date</label>
          <div mix={root}>
            {root.state.segments.map((segment) => {
              const mix = date.segment({ segment })
              return segment.editable ? (
                <input key={segment.key} mix={mix} />
              ) : (
                <span key={segment.key} mix={mix}>
                  –
                </span>
              )
            })}
            <date.FormInput />
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
