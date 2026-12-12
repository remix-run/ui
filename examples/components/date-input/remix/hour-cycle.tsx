import { createField } from "@ui-sdk/remix/field"
import { createTimeInput } from "@ui-sdk/remix/time-input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const timeInput = createTimeInput(handle, {
    hourCycle: 12,
    defaultValue: "18:45",
    onChange: () => handle.update(),
  })
  const field1 = createField(handle)
  const timeInput2 = createTimeInput(handle, {
    hourCycle: 24,
    defaultValue: "18:45",
    onChange: () => handle.update(),
  })
  const field3 = createField(handle)
  const timeInput4 = createTimeInput(handle, {
    granularity: "second",
    hourCycle: 24,
    defaultValue: "18:45:30",
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>12-hour clock</label>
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
      <div mix={field1.mix.root()}>
        <label mix={field1.mix.label()}>24-hour clock</label>
        <div mix={[field1.mix.control(), timeInput2.mix.root()]}>
          {timeInput2.root.segments.map((segment) => {
            const mix = timeInput2.mix.segment({ segment, id: segment.key })
            return segment.editable ? (
              <input key={segment.key} mix={mix} />
            ) : (
              <span key={segment.key} mix={mix}>
                {segment.text}
              </span>
            )
          })}
          <input mix={timeInput2.mix.hiddenInput()} />
        </div>
      </div>
      <div mix={field3.mix.root()}>
        <label mix={field3.mix.label()}>With seconds</label>
        <div mix={[field3.mix.control(), timeInput4.mix.root()]}>
          {timeInput4.root.segments.map((segment) => {
            const mix = timeInput4.mix.segment({ segment, id: segment.key })
            return segment.editable ? (
              <input key={segment.key} mix={mix} />
            ) : (
              <span key={segment.key} mix={mix}>
                {segment.text}
              </span>
            )
          })}
          <input mix={timeInput4.mix.hiddenInput()} />
        </div>
      </div>
    </div>
  )
}

export { Example }
