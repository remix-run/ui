import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createDateInput(handle, {
    min: "2026-01-01",
    max: "2026-12-31",
    defaultValue: "2026-06-15",
  })
  return () => {
    const root = input.root()
    const error = field.error()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Check-in</label>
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
          <p mix={field.description()}>Any day in 2026.</p>
          <div mix={error}>{error.state.message}</div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
