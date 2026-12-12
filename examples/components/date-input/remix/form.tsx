import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { createTimeInput } from "@ui-sdk/remix/time-input"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const dateInput = createDateInput(handle, {
    name: "date",
    defaultValue: "2026-11-02",
    required: true,
    onChange: () => handle.update(),
  })
  const field1 = createField(handle)
  const timeInput = createTimeInput(handle, {
    name: "time",
    defaultValue: "09:30",
    required: true,
    onChange: () => handle.update(),
  })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        const data = [...new FormData(event.currentTarget)].map(
          ([name, value]) => `${name}=${value}`
        )
        log(`Submitted ${data.join(", ")}`)
      })}
    >
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Date</label>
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
        {field.error().present ? (
          <div mix={field.mix.error()}>{field.error.message}</div>
        ) : null}
      </div>
      <div mix={field1.mix.root()}>
        <label mix={field1.mix.label()}>Time</label>
        <div mix={[field1.mix.control(), timeInput.mix.root()]}>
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
        {field1.error().present ? (
          <div mix={field1.mix.error()}>{field1.error.message}</div>
        ) : null}
      </div>
      <div data-slot="row">
        <button type="reset">Reset</button>
        <button type="submit" data-variant="solid">
          Book
        </button>
      </div>
    </form>
  )
}

export { Example }
