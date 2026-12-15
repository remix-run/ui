import { createField } from "@ui-sdk/remix/field"
import { createTimeInput } from "@ui-sdk/remix/time-input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createTimeInput(handle, {
    defaultValue: "09:30",
  })
  return () => {
    const root = input.root()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Meeting time</label>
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
    )
  }
}

export { Example }
