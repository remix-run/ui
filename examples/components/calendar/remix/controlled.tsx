import { ChevronLeft, ChevronRight } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCalendar, type CalendarValue } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  let value: CalendarValue = "2026-10-16"
  function setValue(next: typeof value) {
    value = next
    update()
  }
  let month = "2026-10"
  function setMonth(next: typeof month) {
    month = next
    update()
  }
  const log = useLog(handle)
  const calendarOptions = () =>
    ({
      value,
      month,
      onValueChange: (next, details) => {
        setValue(next)
        log(`Selected ${String(next)} (${details.reason})`)
      },
      onMonthChange: (next, details) => {
        setMonth(next)
        log(`Showing ${next} (${details.reason})`)
      },
    }) satisfies NonNullable<Parameters<typeof createCalendar>[1]>
  const calendar = createCalendar(handle, {
    ...calendarOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    calendar.instance.setOptions({
      ...calendarOptions(),
      id: calendar.instance.id,
    })
    handle.update()
  }
  return () => (
    <div>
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
