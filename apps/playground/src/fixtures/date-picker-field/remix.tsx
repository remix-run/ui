import { createRoot, on, type Handle } from "@remix-run/component"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { createField } from "@ui-sdk/remix/field"
import {
  datePickerFieldFixture as f,
  datePickerFieldOptions,
  datePickerFixture,
} from "tests/fixtures/date-picker.ts"

function DatePickerInField(
  handle: Handle<{
    field: ReturnType<typeof createField>
    required?: boolean
    disabled?: boolean
  }>
) {
  const picker = createDatePicker(handle, {
    today: datePickerFixture.today,
    name: datePickerFixture.name,
    required: handle.props.required,
    disabled: handle.props.disabled,
    onChange: () => handle.update(),
  })

  return () => {
    const { field } = handle.props
    const gridState = picker.grid({ offset: 0, id: "0" })
    const inner = (
      <div class="date-picker-content" mix={picker.mix.content()}>
        <div class="calendar-header">
          <button class="calendar-step" mix={picker.mix.previous()}>
            ‹
          </button>
          <h2 class="calendar-heading" mix={picker.mix.heading()}>
            {picker.heading.label}
          </h2>
          <button class="calendar-step" mix={picker.mix.next()}>
            ›
          </button>
        </div>
        <table
          class="calendar-grid"
          mix={picker.mix.grid({ offset: 0, id: "0" })}
        >
          <thead>
            <tr mix={picker.mix.weekdays({ id: "0" })}>
              {gridState.weekdays.map((weekday, index) => (
                <th
                  key={weekday}
                  scope="col"
                  mix={picker.mix.weekday({ index, id: `0-${index}` })}
                >
                  {picker.weekday({ index, id: `0-${index}` }).label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {gridState.weeks.map((week, weekIndex) => (
              <tr
                key={week[0]!.date}
                mix={picker.mix.week({ id: `0-${weekIndex}` })}
              >
                {week.map((cell) =>
                  cell.hidden ? (
                    <td key={cell.date} />
                  ) : (
                    <td
                      key={cell.date}
                      mix={picker.mix.day({ value: cell.date, offset: 0 })}
                    >
                      {picker.day({ value: cell.date, offset: 0 }).label}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )

    return (
      <div class="date-picker" mix={picker.mix.root()}>
        <input
          mix={[
            picker.mix.input({ id: "start" }),
            field.mix.control({ describedBy: `${picker.instance.id}-hint` }),
          ]}
        />
        <button mix={picker.mix.trigger()}>Calendar</button>
        <span class="date-picker-hint" mix={picker.mix.hint()}>
          {picker.hint.placeholder}
        </span>
        {picker.content.present ? (
          picker.viewport.present ? (
            <div mix={picker.mix.viewport()}>{inner}</div>
          ) : (
            inner
          )
        ) : null}
        <input mix={picker.mix.hiddenInput({ id: "start" })} />
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const { required, disabled } = datePickerFieldOptions()
  let submitted = ""
  let shown = true

  const field = createField(handle, {
    name: datePickerFixture.name,
    disabled,
    onChange: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <form
        mix={on("submit", (event) => {
          event.preventDefault()
          submitted = JSON.stringify([
            ...new FormData(event.currentTarget as HTMLFormElement),
          ])
          handle.update()
        })}
      >
        <div class="field" mix={field.mix.root()}>
          <label mix={field.mix.label()}>{f.label}</label>
          {shown ? (
            <DatePickerInField
              field={field}
              required={required}
              disabled={disabled}
            />
          ) : null}
          <p mix={field.mix.description()}>{f.description}</p>
          {field.error.present ? (
            <div class="field-error" mix={field.mix.error()}>
              {field.error.message}
            </div>
          ) : null}
        </div>
        <button type="submit">Submit</button>
        <button
          type="button"
          mix={on("click", () => {
            shown = false
            handle.update()
          })}
        >
          Remove date picker
        </button>
      </form>
      <output role="status" aria-label="Submitted">
        {submitted}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
