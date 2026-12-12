import { ChevronLeft, ChevronRight } from "lucide"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const priceOf = (date: string) => 80 + ((Number(date.slice(8)) * 7) % 5) * 10

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    today: "2026-10-16",
    defaultValue: "2026-10-16",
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
      <table mix={calendar.mix.grid({ offset: 0, id: "0" })}>
        <thead>
          <tr mix={calendar.mix.weekdays({ id: "0" })}>
            {calendar.grid({ offset: 0, id: "0" }).weekdays.map((_, index) => {
              const props = { index, offset: 0, id: `${0}-${index}` }
              const weekday = calendar.weekday(props)
              return (
                <th key={index} scope="col" mix={calendar.mix.weekday(props)}>
                  <abbr
                    title={weekday.name}
                    data-weekend={
                      weekday.weekday === 0 ||
                      weekday.weekday === 6 ||
                      undefined
                    }
                  >
                    {weekday.label}
                  </abbr>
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
                const day = calendar.day(props)
                return cell.hidden ? (
                  <td key={cell.date} />
                ) : (
                  <td key={cell.date} mix={calendar.mix.day(props)}>
                    <span data-slot="stack">
                      <span>{day.label}</span>
                      {!day.outside && !day.disabled && (
                        <span data-slot="hint">${priceOf(day.date)}</span>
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

export { Example }
