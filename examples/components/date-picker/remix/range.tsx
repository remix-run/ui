import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const datePicker = createDatePicker(handle, {
    mode: "range",
    months: 2,
    monthFormat: "short",
    defaultValue: ["2026-10-12", "2026-10-16"],
    onChange: () => handle.update(),
  })
  const anchor = `date-picker-field-${handle.id}`
  const placement = {
    anchor: `[id="${anchor}"]`,
    align: "center",
  } as const

  return () => (
    <div mix={datePicker.mix.root()}>
      <div data-slot="row" id={anchor}>
        <input
          aria-label="Check in"
          placeholder="Check in"
          mix={datePicker.mix.input({ id: "start" })}
        />
        <span data-slot="hint">–</span>
        <input
          aria-label="Check out"
          placeholder="Check out"
          mix={datePicker.mix.input({ end: true, id: "end" })}
        />
        <button data-variant="ghost" mix={datePicker.mix.trigger()}>
          <Icon icon={Calendar} />
        </button>
      </div>
      {datePicker.content(placement).present ? (
        <div mix={datePicker.mix.content(placement)}>
          <div data-slot="row">
            <button data-variant="ghost" mix={datePicker.mix.previous()}>
              <Icon icon={ChevronLeft} />
            </button>
            <h2 mix={datePicker.mix.heading()}>{datePicker.heading.label}</h2>
            <button data-variant="ghost" mix={datePicker.mix.next()}>
              <Icon icon={ChevronRight} />
            </button>
          </div>
          <div data-slot="row">
            {[0, 1].map((offset) => (
              <table
                key={offset}
                mix={datePicker.mix.grid({ offset, id: String(offset) })}
              >
                <thead>
                  <tr mix={datePicker.mix.weekdays({ id: String(offset) })}>
                    {datePicker
                      .grid({ offset, id: String(offset) })
                      .weekdays.map((_, index) => {
                        const props = {
                          index,
                          offset,
                          id: `${offset}-${index}`,
                        }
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
                    .grid({ offset, id: String(offset) })
                    .weeks.map((week, index) => (
                      <tr
                        key={index}
                        mix={datePicker.mix.week({ id: `${offset}-${index}` })}
                      >
                        {week.map((cell) => {
                          const props = { value: cell.date, offset }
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
            ))}
          </div>
        </div>
      ) : null}
      <input mix={datePicker.mix.hiddenInput({ id: "start" })} />
      <input mix={datePicker.mix.hiddenInput({ id: "end", end: true })} />
    </div>
  )
}

export { Example }
