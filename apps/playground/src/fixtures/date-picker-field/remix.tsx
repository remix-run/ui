import { createRoot, on, type Handle } from "remix/component"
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
  const hintId = `${handle.id}-hint`
  const picker = createDatePicker(handle, {
    today: datePickerFixture.today,
    name: datePickerFixture.name,
    required: handle.props.required,
    disabled: handle.props.disabled,
  })

  return () => {
    picker.setOptions({
      required: handle.props.required,
      disabled: handle.props.disabled,
    })
    const hint = picker.hint()
    const { field } = handle.props
    const grid = picker.grid()
    const heading = picker.heading()
    const content = picker.content()
    const inner = (
      <div class="date-picker-content" mix={content}>
        <div class="calendar-header">
          <button class="calendar-step" mix={picker.previous()}>
            ‹
          </button>
          <h2 class="calendar-heading" mix={heading}>
            {heading.state.label}
          </h2>
          <button class="calendar-step" mix={picker.next()}>
            ›
          </button>
        </div>
        <table class="calendar-grid" mix={grid}>
          <thead>
            <tr mix={grid.weekdays()}>
              {grid.state.weekdays.map((weekday, index) => {
                const column = grid.weekday({ index })
                return (
                  <th key={weekday} scope="col" mix={column}>
                    {column.state.label}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {grid.state.weeks.map((week, weekIndex) => (
              <tr key={week[0]!.date} mix={grid.week({ index: weekIndex })}>
                {week.map((cell) => {
                  const day = grid.day({ value: cell.date })
                  return cell.hidden ? (
                    <td key={cell.date} />
                  ) : (
                    <td key={cell.date} mix={day}>
                      {day.state.label}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )

    const viewport = picker.viewport()
    return (
      <div class="date-picker" mix={picker.root()}>
        <input mix={[picker.input(), field.control({ describedBy: hintId })]} />
        <button mix={picker.trigger()}>Calendar</button>
        <span id={hintId} class="date-picker-hint" mix={hint}>
          {hint.state.placeholder}
        </span>
        {content.present ? (
          viewport.present ? (
            <div mix={viewport}>{inner}</div>
          ) : (
            inner
          )
        ) : null}
        <input mix={picker.hiddenInput()} />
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
  })

  return () => {
    const error = field.error()
    return (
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
          <div class="field" mix={field.root()}>
            <label mix={field.label()}>{f.label}</label>
            {shown ? (
              <DatePickerInField
                field={field}
                required={required}
                disabled={disabled}
              />
            ) : null}
            <p mix={field.description()}>{f.description}</p>
            {error.present ? (
              <div class="field-error" mix={error}>
                {error.state.message}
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
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
