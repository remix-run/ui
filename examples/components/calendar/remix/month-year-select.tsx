import { ChevronLeft, ChevronRight } from "lucide"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    defaultMonth: "1990-06",
    min: "1920-01-01",
    max: "2026-10-16",
  })
  return () => {
    const heading = calendar.heading()
    const monthSelect = calendar.monthSelect()
    const yearSelect = calendar.yearSelect()
    const grid = calendar.grid()
    return (
      <div mix={calendar}>
        <div data-slot="row">
          <button data-variant="ghost" mix={calendar.previous()}>
            <Icon icon={ChevronLeft} />
          </button>
          <h2 mix={heading}>{heading.state.label}</h2>
          <div data-slot="row">
            <select mix={monthSelect}>
              {monthSelect.state.options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                >
                  {option.label}
                </option>
              ))}
            </select>
            <select mix={yearSelect}>
              {yearSelect.state.options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <button data-variant="ghost" mix={calendar.next()}>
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
      </div>
    )
  }
}

export { Example }
