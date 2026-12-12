import { ChevronLeft, ChevronRight } from "lucide"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    defaultMonth: "1990-06",
    min: "1920-01-01",
    max: "2026-10-16",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={calendar.mix.root()}>
      <div data-slot="row">
        <button data-variant="ghost" mix={calendar.mix.previous()}>
          <Icon icon={ChevronLeft} />
        </button>
        <h2 mix={calendar.mix.heading()}>{calendar.heading.label}</h2>
        <div data-slot="row">
          <select mix={calendar.mix.monthSelect()}>
            {calendar.monthSelect().options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          <select mix={calendar.mix.yearSelect()}>
            {calendar.yearSelect().options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <button data-variant="ghost" mix={calendar.mix.next()}>
          <Icon icon={ChevronRight} />
        </button>
      </div>
      <table mix={calendar.mix.grid({ offset: 0, id: "0" })}>
        <thead>
          <tr mix={calendar.mix.weekdays({ id: "0" })}>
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
  )
}

export { Example }
