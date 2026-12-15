import { todayDate } from "@ui-sdk/core/date"
import {
  createCalendarController,
  createCalendar,
} from "@ui-sdk/remix/calendar"
import { ChevronLeft, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const controller = createCalendarController()
  const select = (date: string) => {
    controller.setValue(date)
    controller.focus(date)
  }
  const calendar = createCalendar(handle, {
    controller,
    defaultValue: "2026-10-16",
    defaultMonth: "2026-10",
  })
  return () => {
    const heading = calendar.heading()
    const grid = calendar.grid()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              select("2026-12-25")
            })}
          >
            Go to Christmas
          </button>
          <button
            type="button"
            mix={on("click", () => {
              select(todayDate())
            })}
          >
            Today
          </button>
        </div>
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
