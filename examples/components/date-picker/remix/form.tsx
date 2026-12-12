import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle, { onChange: () => handle.update() })
  const datePicker = createDatePicker(handle, {
    required: true,
    name: "due",
    onChange: () => handle.update(),
  })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(`Submitted due=${new FormData(event.currentTarget).get("due")}`)
      })}
    >
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Due date</label>
        <div mix={datePicker.mix.root()}>
          <div data-slot="row">
            <input
              mix={[field.mix.control(), datePicker.mix.input({ id: "start" })]}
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
                <h2 mix={datePicker.mix.heading()}>
                  {datePicker.heading.label}
                </h2>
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
        <p mix={field.mix.description()}>When the invoice is due.</p>
        <div>
          {field.error({ match: "valueMissing" }).present ? (
            <div mix={field.mix.error({ match: "valueMissing" })}>
              Choose a due date.
            </div>
          ) : null}
        </div>
      </div>
      <button type="submit">Submit</button>
    </form>
  )
}

export { Example }
