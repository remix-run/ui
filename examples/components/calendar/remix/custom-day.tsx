import { ChevronLeft, ChevronRight } from "lucide"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const priceOf = (date: string) => 80 + ((Number(date.slice(8)) * 7) % 5) * 10

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    today: "2026-10-16",
    defaultValue: "2026-10-16",
  })
  return () => {
    const heading = calendar.heading()
    const grid = calendar.grid()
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
        <table mix={grid}>
          <thead>
            <tr mix={grid.weekdays()}>
              {grid.state.weekdays.map((_, index) => {
                const weekday = grid.weekday({ index })
                return (
                  <th key={index} scope="col" mix={weekday}>
                    <abbr
                      title={weekday.state.name}
                      data-weekend={
                        weekday.state.weekday === 0 ||
                        weekday.state.weekday === 6 ||
                        undefined
                      }
                    >
                      {weekday.state.label}
                    </abbr>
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
                      <span data-slot="stack">
                        <span>{day.state.label}</span>
                        {!day.state.outside && !day.state.disabled && (
                          <span data-slot="hint">
                            ${priceOf(day.state.date)}
                          </span>
                        )}
                      </span>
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
