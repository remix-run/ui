import { ChevronLeft, ChevronRight } from "lucide"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function isoWeek(date: string) {
  const day = new Date(`${date}T00:00:00Z`)
  day.setUTCDate(day.getUTCDate() + 3 - ((day.getUTCDay() + 6) % 7))
  const firstThursday = new Date(Date.UTC(day.getUTCFullYear(), 0, 4))
  const days = (day.getTime() - firstThursday.getTime()) / 86400000
  return 1 + Math.round((days - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7)
}

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    weekStartsOn: 1,
    defaultValue: "2026-10-16",
  })
  return () => {
    const previous = calendar.previous()
    const heading = calendar.heading()
    const grid = calendar.grid()
    return (
      <div mix={calendar}>
        <div data-slot="row">
          <button
            data-variant="ghost"
            mix={previous}
            title={`Show ${previous.state.month}`}
          >
            <Icon icon={ChevronLeft} />
          </button>
          <h2 mix={heading}>{heading.state.label}</h2>
          <button data-variant="ghost" mix={calendar.next()}>
            <Icon icon={ChevronRight} />
          </button>
        </div>
        <table mix={grid}>
          <thead>
            <tr>
              <th scope="col">
                <abbr title="Week">Wk</abbr>
              </th>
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
            {grid.state.weeks.map((week) => (
              <tr key={week[0]!.date}>
                <th scope="row" data-slot="hint">
                  {isoWeek(week[0]!.date)}
                </th>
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
