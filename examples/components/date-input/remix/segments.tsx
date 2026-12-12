import type { Handle } from "@remix-run/component"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const date = createDateInput(handle, {
    defaultValue: "2026-11-02",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Start date</label>
      <div mix={[field.mix.control(), date.mix.root()]}>
        {date.root.segments.map((segment) => {
          const mix = date.mix.segment({ segment, id: segment.key })
          return segment.editable ? (
            <input key={segment.key} mix={mix} />
          ) : (
            <span key={segment.key} mix={mix}>
              –
            </span>
          )
        })}
        <input mix={date.mix.hiddenInput()} />
      </div>
    </div>
  )
}

export { Example }
