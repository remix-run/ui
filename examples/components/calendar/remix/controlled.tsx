import { ChevronLeft, ChevronRight } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCalendar, type CalendarValue } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  let value: CalendarValue = "2026-10-16"
  let month = "2026-10"
  const log = getLog(handle)

  const calendar = createCalendar(handle, {
    value,
    month,
    onValueChange: (next, details) => {
      value = next
      handle.update()
      log(`Selected ${String(next)} (${details.reason})`)
    },
    onMonthChange: (next, details) => {
      month = next
      handle.update()
      log(`Showing ${next} (${details.reason})`)
    },
  })
  return () => {
    calendar.setOptions({ value, month })
    const heading = calendar.heading()
    const grid = calendar.grid()
    return (
      <div>
        <div mix={calendar}>
          <div data-slot="row">
            <button data-variant="ghost" mix={calendar.previous()}>
              <Icon icon={ChevronLeft} />
            </button>
            <h2 mix={heading}>{heading.state.label}</h2>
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
      </div>
    )
  }
}

export { Example }
