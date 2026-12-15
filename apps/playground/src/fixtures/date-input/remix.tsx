import { createRoot, on, type Handle } from "remix/component"
import {
  createDateInput,
  createDateInputController,
} from "@ui-sdk/remix/date-input"
import { createField } from "@ui-sdk/remix/field"
import { createTimeInput } from "@ui-sdk/remix/time-input"
import {
  dateInputAction,
  dateInputFixture,
  dateInputOptions,
} from "tests/fixtures/date-input.ts"

function Fixture(handle: Handle) {
  const controller = createDateInputController()
  let action = ""
  let submitted = ""
  const { date, time, cancel, ...shared } = dateInputOptions()
  const f = dateInputFixture

  const dateField = createField(handle, {
    name: f.date.name,
  })
  const dateInput = createDateInput(handle, {
    controller,
    name: dateField.state.name,
    ...date,
    ...shared,
    onValueChange: (value, details) => {
      if (cancel && value === cancel) {
        return details.cancel()
      }
      action = dateInputAction.change("date", value, details.reason)
      handle.update()
    },
  })

  const timeField = createField(handle, { name: f.time.name })
  const timeInput = createTimeInput(handle, {
    name: timeField.state.name,
    ...time,
    ...shared,
    onValueChange: (value, details) => {
      action = dateInputAction.change("time", value, details.reason)
      handle.update()
    },
  })

  return () => {
    const dateRoot = dateInput.root()
    const timeRoot = timeInput.root()
    const dateFieldError = dateField.error()
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          aria-label={f.form.label}
          mix={on("submit", (event) => {
            event.preventDefault()
            submitted = JSON.stringify([...new FormData(event.currentTarget)])
            handle.update()
          })}
        >
          <div class="field" mix={dateField.root()}>
            <label mix={dateField.label()}>{f.date.label}</label>
            <div class="date-input" mix={[dateField.control(), dateRoot]}>
              {dateRoot.state.segments.map((segment) =>
                segment.editable ? (
                  <input
                    key={segment.key}
                    mix={dateInput.segment({ segment })}
                  />
                ) : (
                  <span key={segment.key} mix={dateInput.segment({ segment })}>
                    {segment.text}
                  </span>
                )
              )}
              <input mix={dateInput.hiddenInput()} />
            </div>
            {dateFieldError.present ? (
              <p class="field-error" mix={dateFieldError}>
                {dateFieldError.state.message}
              </p>
            ) : null}
          </div>
          <div class="field" mix={timeField.root()}>
            <label mix={timeField.label()}>{f.time.label}</label>
            <div class="date-input" mix={[timeField.control(), timeRoot]}>
              {timeRoot.state.segments.map((segment) =>
                segment.editable ? (
                  <input
                    key={segment.key}
                    mix={timeInput.segment({ segment })}
                  />
                ) : (
                  <span key={segment.key} mix={timeInput.segment({ segment })}>
                    {segment.text}
                  </span>
                )
              )}
              <input mix={timeInput.hiddenInput()} />
            </div>
          </div>
          <button type="submit">{f.form.submit}</button>
          <button type="reset">{f.form.reset}</button>
        </form>
        <button
          mix={on("click", () => {
            controller.setValue(f.filled)
          })}
        >
          Set date
        </button>
        <button
          mix={on("click", () => {
            controller.clear()
          })}
        >
          Clear date
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output aria-label="Submitted">{submitted}</output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
