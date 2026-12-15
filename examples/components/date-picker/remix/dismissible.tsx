import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import {
  createDatePicker,
  type DatePickerValue,
} from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  let value: DatePickerValue = null
  let asking = false
  function setAsking(next: typeof asking) {
    asking = next
    handle.update()
  }

  const picker = createDatePicker(handle, {
    mode: "range",
    defaultMonth: "2026-10",
    value,
    onValueChange: (next) => {
      value = next
      handle.update()
      setAsking(false)
    },
    onOpenChange: (open) => open && setAsking(false),
    dismissible: value !== null,
    onDismissAttempt: () => setAsking(true),
  })
  return () => {
    picker.setOptions({ value, dismissible: value !== null })
    const grid = picker.grid()
    const heading = picker.heading()
    return (
      <div mix={picker}>
        <div data-slot="row">
          <input
            aria-label="Check in"
            placeholder="Check in"
            mix={picker.input()}
          />
          <span data-slot="hint">–</span>
          <input
            aria-label="Check out"
            placeholder="Check out"
            mix={picker.input({ end: true })}
          />
          <button data-variant="ghost" mix={picker.trigger()}>
            <Icon icon={Calendar} />
          </button>
        </div>
        <div mix={picker.content()}>
          <div data-slot="row">
            <button data-variant="ghost" mix={picker.previous()}>
              <Icon icon={ChevronLeft} />
            </button>
            <h2 mix={heading}>{heading.state.label}</h2>
            <button data-variant="ghost" mix={picker.next()}>
              <Icon icon={ChevronRight} />
            </button>
          </div>
          <table mix={grid}>
            <thead>
              <tr mix={grid.weekdays()}>
                {grid.state.weekdays.map((_, index) => {
                  const weekday = grid.weekday({ index })
                  return (
                    <th key={index} scope="col" mix={weekday}>
                      {weekday.state.label}
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {grid.state.weeks.map((week, index) => (
                <tr key={index} mix={grid.week({ index })}>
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
          {asking && (
            <p data-slot="hint" role="alert">
              Pick a check-out date to finish your stay.
            </p>
          )}
        </div>
        <picker.FormInput />
      </div>
    )
  }
}

export { Example }
