import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const picker = createDatePicker(handle, {
    mode: "range",
    today: "2026-10-16",
  })
  return () => {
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
          <div data-slot="row">
            <button
              data-variant="ghost"
              mix={picker.preset({
                value: ["2026-10-10", "2026-10-16"],
              })}
            >
              Last 7 Days
            </button>
            <button
              data-variant="ghost"
              mix={picker.preset({
                value: ["2026-09-17", "2026-10-16"],
              })}
            >
              Last 30 Days
            </button>
            <button
              data-variant="ghost"
              mix={picker.preset({
                value: ["2026-10-01", "2026-10-31"],
              })}
            >
              This Month
            </button>
          </div>
        </div>
        <picker.FormInput />
      </div>
    )
  }
}

export { Example }
