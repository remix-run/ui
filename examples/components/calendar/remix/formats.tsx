import { ChevronLeft, ChevronRight } from "lucide"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    months: 2,
    pageBy: "page",
    defaultValue: "2026-10-16",
    weekdayFormat: "two-letter",
    monthFormat: "short",
    onChange: () => handle.update(),
  })
  return () => (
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
      <div data-slot="row">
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
        <table mix={calendar.mix.grid({ offset: 1, id: String(1) })}>
          <thead>
            <tr mix={calendar.mix.weekdays({ id: String(1) })}>
              {calendar
                .grid({ offset: 1, id: String(1) })
                .weekdays.map((_, index) => {
                  const props = { index, offset: 1, id: `${1}-${index}` }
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
            {calendar
              .grid({ offset: 1, id: String(1) })
              .weeks.map((week, index) => (
                <tr
                  key={index}
                  mix={calendar.mix.week({ id: `${1}-${index}` })}
                >
                  {week.map((cell) => {
                    const props = { value: cell.date, offset: 1 }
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
