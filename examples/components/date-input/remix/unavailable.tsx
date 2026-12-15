import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createDateInput(handle, {
    defaultValue: "2026-11-02",
    unavailable: { weekday: [0, 6] },
  })
  return () => {
    const root = input.root()
    const error = field.error()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Delivery date</label>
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
          <p mix={field.description()}>We deliver Monday to Friday.</p>
          <div mix={error}>{error.state.message}</div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
