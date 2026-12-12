import { createRoot, on, type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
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
    onChange: () => handle.update(),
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
    onChange: () => handle.update(),
  })

  return () => (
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
        <div class="field" mix={dateField.mix.root()}>
          <label mix={dateField.mix.label()}>{f.date.label}</label>
          <div
            class="date-input"
            mix={[dateField.mix.control(), dateInput.mix.root()]}
          >
            {dateInput.root.segments.map((segment) =>
              segment.editable ? (
                <input
                  key={segment.key}
                  mix={dateInput.mix.segment({ segment, id: segment.key })}
                />
              ) : (
                <span
                  key={segment.key}
                  mix={dateInput.mix.segment({ segment, id: segment.key })}
                >
                  {segment.text}
                </span>
              )
            )}
            <input mix={dateInput.mix.hiddenInput()} />
          </div>
          {dateField.error.present ? (
            <p class="field-error" mix={dateField.mix.error()}>
              {dateField.error.message}
            </p>
          ) : null}
        </div>
        <div class="field" mix={timeField.mix.root()}>
          <label mix={timeField.mix.label()}>{f.time.label}</label>
          <div
            class="date-input"
            mix={[timeField.mix.control(), timeInput.mix.root()]}
          >
            {timeInput.root.segments.map((segment) =>
              segment.editable ? (
                <input
                  key={segment.key}
                  mix={timeInput.mix.segment({ segment, id: segment.key })}
                />
              ) : (
                <span
                  key={segment.key}
                  mix={timeInput.mix.segment({ segment, id: segment.key })}
                >
                  {segment.text}
                </span>
              )
            )}
            <input mix={timeInput.mix.hiddenInput()} />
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
