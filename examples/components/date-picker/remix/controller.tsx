import {
  createDatePickerController,
  createDatePicker,
} from "@ui-sdk/remix/date-picker"
import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

const controller = createDatePickerController()
function Example(handle: Handle) {
  const datePicker = createDatePicker(handle, {
    controller,
    defaultValue: "2026-10-16",
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            controller.setValue("2026-12-25")
          })}
        >
          Choose Christmas
        </button>
        <button
          type="button"
          mix={on("click", () => {
            controller.open()
          })}
        >
          Open
        </button>
      </div>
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
    </div>
  )
}

export { Example }
