import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const dateInput = createDateInput(handle, {
    min: "2026-01-01",
    max: "2026-12-31",
    defaultValue: "2026-06-15",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Check-in</label>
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
      <p mix={field.mix.description()}>Any day in 2026.</p>
      {field.error().present ? (
        <div mix={field.mix.error()}>{field.error.message}</div>
      ) : null}
    </div>
  )
}

export { Example }
