import { ChevronLeft, ChevronRight } from "lucide"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={calendar.mix.root()}>
      <div data-slot="row">
        <button
          data-variant="ghost"
          mix={calendar.mix.previous()}
          title={`Show ${calendar.previous.month}`}
        >
          <Icon icon={ChevronLeft} />
        </button>
        <h2 mix={calendar.mix.heading()}>{calendar.heading.label}</h2>
        <button data-variant="ghost" mix={calendar.mix.next()}>
          <Icon icon={ChevronRight} />
        </button>
      </div>
      <table mix={calendar.mix.grid({ offset: 0, id: "0" })}>
        <thead>
          <tr>
            <th scope="col">
              <abbr title="Week">Wk</abbr>
            </th>
            {calendar.grid({ offset: 0, id: "0" }).weekdays.map((_, index) => {
              const props = { index, offset: 0, id: `${0}-${index}` }
              return (
                <th key={index} scope="col" mix={calendar.mix.weekday(props)}>
                  {calendar.weekday(props).label}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {calendar.grid({ offset: 0, id: "0" }).weeks.map((week) => (
            <tr key={week[0]!.date}>
              <th scope="row" data-slot="hint">
                {isoWeek(week[0]!.date)}
              </th>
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
  )
}

export { Example }
