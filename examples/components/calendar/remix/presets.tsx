import { addDays, endOfMonth, startOfMonth } from "@ui-sdk/core/date"
import {
  createCalendarController,
  createCalendar,
} from "@ui-sdk/remix/calendar"
import { ChevronLeft, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  return () => (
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
      <div mix={calendar.mix.root()}>
        <div data-slot="row">
          <button data-variant="ghost" mix={calendar.mix.previous()}>
            <Icon icon={ChevronLeft} />
          </button>
          <h2 mix={calendar.mix.heading()}>{calendar.heading.label}</h2>
          <button data-variant="ghost" mix={calendar.mix.next()}>
            <Icon icon={ChevronRight} />
          </button>
        </div>
        <table mix={calendar.mix.grid({ offset: 0, id: "0" })}>
          <thead>
            <tr mix={calendar.mix.weekdays({ id: "0" })}>
              {calendar
                .grid({ offset: 0, id: "0" })
                .weekdays.map((_, index) => {
                  const props = { index, offset: 0, id: `${0}-${index}` }
                  return (
                    <th
                      key={index}
                      scope="col"
                      mix={calendar.mix.weekday(props)}
                    >
                      {calendar.weekday(props).label}
                    </th>
                  )
                })}
            </tr>
          </thead>
          <tbody>
            {calendar.grid({ offset: 0, id: "0" }).weeks.map((week, index) => (
              <tr key={index} mix={calendar.mix.week({ id: `${0}-${index}` })}>
                {week.map((cell) => {
                  const props = { value: cell.date, offset: 0 }
                  return cell.hidden ? (
                    <td key={cell.date} />
                  ) : (
                    <td key={cell.date} mix={calendar.mix.day(props)}>
                      {calendar.day(props).label}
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

export { Example }
