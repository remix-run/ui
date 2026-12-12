import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const dateInput = createDateInput(handle, {
    defaultValue: "2026-11-02",
    unavailable: { weekday: [0, 6] },
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Delivery date</label>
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
      <p mix={field.mix.description()}>We deliver Monday to Friday.</p>
      {field.error().present ? (
        <div mix={field.mix.error()}>{field.error.message}</div>
      ) : null}
    </div>
  )
}

export { Example }
