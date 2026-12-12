import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const dateInput = createDateInput(handle, {
    granularity: "minute",
    defaultValue: "2026-11-02T14:30",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Departure</label>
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
    </div>
  )
}

export { Example }
