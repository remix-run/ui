import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const datePicker = createDatePicker(handle, {
    mode: "range",
    today: "2026-10-16",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={datePicker.mix.root()}>
      <div data-slot="row">
        <input
          aria-label="Check in"
          placeholder="Check in"
          mix={datePicker.mix.input({ id: "start" })}
        />
        <span data-slot="hint">–</span>
        <input
          aria-label="Check out"
          placeholder="Check out"
          mix={datePicker.mix.input({ id: "end", end: true })}
        />
        <button data-variant="ghost" mix={datePicker.mix.trigger()}>
          <Icon icon={Calendar} />
        </button>
      </div>
      {datePicker.content().present ? (
        <div mix={datePicker.mix.content()}>
          <div data-slot="row">
            <button data-variant="ghost" mix={datePicker.mix.previous()}>
              <Icon icon={ChevronLeft} />
            </button>
            <h2 mix={datePicker.mix.heading()}>{datePicker.heading.label}</h2>
            <button data-variant="ghost" mix={datePicker.mix.next()}>
              <Icon icon={ChevronRight} />
            </button>
          </div>
          <table mix={datePicker.mix.grid({ offset: 0, id: "0" })}>
            <thead>
              <tr mix={datePicker.mix.weekdays({ id: "0" })}>
                {datePicker
                  .grid({ offset: 0, id: "0" })
                  .weekdays.map((_, index) => {
                    const props = { index, offset: 0, id: `${0}-${index}` }
                    return (
                      <th
                        key={index}
                        scope="col"
                        mix={datePicker.mix.weekday(props)}
                      >
                        {datePicker.weekday(props).label}
                      </th>
                    )
                  })}
              </tr>
            </thead>
            <tbody>
              {datePicker
                .grid({ offset: 0, id: "0" })
                .weeks.map((week, index) => (
                  <tr
                    key={index}
                    mix={datePicker.mix.week({ id: `${0}-${index}` })}
                  >
                    {week.map((cell) => {
                      const props = { value: cell.date, offset: 0 }
                      return cell.hidden ? (
                        <td key={cell.date} />
                      ) : (
                        <td key={cell.date} mix={datePicker.mix.day(props)}>
                          {datePicker.day(props).label}
                        </td>
                      )
                    })}
                  </tr>
                ))}
            </tbody>
          </table>
          <div data-slot="row">
            <button
              data-variant="ghost"
              mix={datePicker.mix.preset({
                value: ["2026-10-10", "2026-10-16"],
              })}
            >
              Last 7 Days
            </button>
            <button
              data-variant="ghost"
              mix={datePicker.mix.preset({
                value: ["2026-09-17", "2026-10-16"],
              })}
            >
              Last 30 Days
            </button>
            <button
              data-variant="ghost"
              mix={datePicker.mix.preset({
                value: ["2026-10-01", "2026-10-31"],
              })}
            >
              This Month
            </button>
          </div>
        </div>
      ) : null}
      <input mix={datePicker.mix.hiddenInput({ id: "start" })} />
      <input mix={datePicker.mix.hiddenInput({ end: true, id: "end" })} />
    </div>
  )
}

export { Example }
