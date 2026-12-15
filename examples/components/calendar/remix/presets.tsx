import { addDays, endOfMonth, startOfMonth } from "@ui-sdk/core/date"
import {
  createCalendarController,
  createCalendar,
} from "@ui-sdk/remix/calendar"
import { ChevronLeft, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

const today = "2026-10-16"
const presets = [
  { label: "Last 7 Days", range: [addDays(today, -6), today] },
  { label: "This Month", range: [startOfMonth(today), endOfMonth(today)] },
  { label: "Next 30 Days", range: [today, addDays(today, 29)] },
] as const
function Example(handle: Handle) {
  const controller = createCalendarController()
  const calendar = createCalendar(handle, {
    mode: "range",
    controller,
    today,
    defaultMonth: "2026-10",
  })
  return () => {
    const heading = calendar.heading()
    const grid = calendar.grid()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              data-size="sm"
              mix={on("click", () => {
                controller.setValue([...preset.range])
                controller.focus(preset.range[0])
              })}
            >
              {preset.label}
            </button>
          ))}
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
