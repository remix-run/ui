import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { useLog } from "../../../shared/remix/log"
import {
  type DatePickerValue,
  createDatePicker,
} from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  let value: DatePickerValue = "2026-10-16"
  function setValue(next: typeof value) {
    value = next
    update()
  }
  const log = useLog(handle)
  const datePickerOptions = () =>
    ({
      value,
      onValueChange: (next, details) => {
        setValue(next)
        log(`${next ?? "No date"} (${details.reason})`)
      },
    }) satisfies NonNullable<Parameters<typeof createDatePicker>[1]>
  const datePicker = createDatePicker(handle, {
    ...datePickerOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    datePicker.instance.setOptions({
      ...datePickerOptions(),
      id: datePicker.instance.id,
    })
    handle.update()
  }
  return () => (
    <div mix={datePicker.mix.root()}>
      <div data-slot="row">
        <input
          aria-label="Due date"
          mix={datePicker.mix.input({ id: "start" })}
        />
        <button data-variant="ghost" mix={datePicker.mix.trigger()}>
          <Icon icon={Calendar} />
        </button>
      </div>
      {datePicker.hint().present ? (
        <p mix={datePicker.mix.hint()}>{datePicker.hint.placeholder}</p>
      ) : null}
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
        </div>
      ) : null}
      <input mix={datePicker.mix.hiddenInput({ id: "start" })} />
    </div>
  )
}

export { Example }
