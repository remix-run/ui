import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const dateInput = createDateInput(handle, {
    name: "birthday",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Birthday</label>
      <div mix={[field.mix.control(), dateInput.mix.root()]}>
        {dateInput.root.segments.map((segment) => {
          const mix = dateInput.mix.segment({ segment, id: segment.key })
          return segment.editable ? (
            <input key={segment.key} mix={mix} />
          ) : (
            <span key={segment.key} mix={mix}>
              {segment.text}
            </span>
          )
        })}
        <input mix={dateInput.mix.hiddenInput()} />
      </div>
      <p mix={field.mix.description()}>We send a card on the day.</p>
    </div>
  )
}

export { Example }
