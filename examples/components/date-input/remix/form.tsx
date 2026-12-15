import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createDateInput } from "@ui-sdk/remix/date-input"
import { createTimeInput } from "@ui-sdk/remix/time-input"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const dateField = createField(handle)
  const dateInput = createDateInput(handle, {
    name: "date",
    defaultValue: "2026-11-02",
    required: true,
  })
  const timeField = createField(handle)
  const timeInput = createTimeInput(handle, {
    name: "time",
    defaultValue: "09:30",
    required: true,
  })
  return () => {
    const dateRoot = dateInput.root()
    const dateError = dateField.error()
    const timeRoot = timeInput.root()
    const timeError = timeField.error()
    return (
      <form
        data-slot="stack"
        mix={on("submit", (event) => {
          event.preventDefault()
          const entries = [...new FormData(event.currentTarget)].map(
            ([name, value]) => `${name}=${value}`
          )
          log(`Submitted ${entries.join(", ")}`)
        })}
      >
        <div mix={dateField}>
          <dateField.Context>
            <label mix={dateField.label()}>Date</label>
            <div mix={dateRoot}>
              {dateRoot.state.segments.map((segment) => {
                const mix = dateInput.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <dateInput.FormInput />
            </div>
            <div mix={dateError}>{dateError.state.message}</div>
          </dateField.Context>
        </div>
        <div mix={timeField}>
          <timeField.Context>
            <label mix={timeField.label()}>Time</label>
            <div mix={timeRoot}>
              {timeRoot.state.segments.map((segment) => {
                const mix = timeInput.segment({ segment })
                return segment.editable ? (
                  <input key={segment.key} mix={mix} />
                ) : (
                  <span key={segment.key} mix={mix}>
                    {segment.text}
                  </span>
                )
              })}
              <timeInput.FormInput />
            </div>
            <div mix={timeError}>{timeError.state.message}</div>
          </timeField.Context>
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
}

export { Example }
