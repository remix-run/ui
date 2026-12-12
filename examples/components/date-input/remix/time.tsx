import { createField } from "@ui-sdk/remix/field"
import { createTimeInput } from "@ui-sdk/remix/time-input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const timeInput = createTimeInput(handle, {
    defaultValue: "09:30",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Meeting time</label>
      <div mix={[field.mix.control(), timeInput.mix.root()]}>
        {timeInput.root.segments.map((segment) => {
          const mix = timeInput.mix.segment({ segment, id: segment.key })
          return segment.editable ? (
            <input key={segment.key} mix={mix} />
          ) : (
            <span key={segment.key} mix={mix}>
              {segment.text}
            </span>
          )
        })}
        <input mix={timeInput.mix.hiddenInput()} />
      </div>
    </div>
  )
}

export { Example }
