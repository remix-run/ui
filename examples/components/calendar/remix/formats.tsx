import { ChevronLeft, ChevronRight } from "lucide"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    months: 2,
    pageBy: "page",
    defaultValue: "2026-10-16",
    weekdayFormat: "two-letter",
    monthFormat: "short",
  })
  return () => {
    const heading = calendar.heading()
    const grid = calendar.grid()
    const nextGrid = calendar.grid({ offset: 1 })
    return (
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
        <div data-slot="row">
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
          <table mix={nextGrid}>
            <thead>
              <tr mix={nextGrid.weekdays()}>
                {nextGrid.state.weekdays.map((_, index) => {
                  const weekday = nextGrid.weekday({ index })
                  return (
                    <th key={index} scope="col" mix={weekday}>
                      {weekday.state.label}
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {nextGrid.state.weeks.map((week, index) => (
                <tr key={index} mix={nextGrid.week({ index })}>
                  {week.map((cell) => {
                    const day = nextGrid.day({ value: cell.date })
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
