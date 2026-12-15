import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createDateInput(handle, {
    name: "birthday",
  })
  return () => {
    const root = input.root()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Birthday</label>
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
          <p mix={field.description()}>We send a card on the day.</p>
        </field.Context>
      </div>
    )
  }
}

export { Example }
