import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const picker = createDatePicker(handle, {
    required: true,
    name: "due",
  })
  return () => {
    const grid = picker.grid()
    const heading = picker.heading()
    return (
      <form
        data-slot="stack"
        mix={on("submit", (event) => {
          event.preventDefault()
          log(`Submitted due=${new FormData(event.currentTarget).get("due")}`)
        })}
      >
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Due date</label>
            <div mix={picker}>
              <div data-slot="row">
                <input mix={picker.input()} />
                <button data-variant="ghost" mix={picker.trigger()}>
                  <Icon icon={Calendar} />
                </button>
              </div>
              <div mix={picker.content()}>
                <div data-slot="row">
                  <button data-variant="ghost" mix={picker.previous()}>
                    <Icon icon={ChevronLeft} />
                  </button>
                  <h2 mix={heading}>{heading.state.label}</h2>
                  <button data-variant="ghost" mix={picker.next()}>
                    <Icon icon={ChevronRight} />
                  </button>
                </div>
                <table mix={grid}>
                  <thead>
                    <tr mix={grid.weekdays()}>
                      {grid.state.weekdays.map((_, index) => {
                        const weekday = grid.weekday({ index })
                        return (
                          <th key={index} scope="col" mix={weekday}>
                            {weekday.state.label}
                          </th>
                        )
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {grid.state.weeks.map((week, index) => (
                      <tr key={index} mix={grid.week({ index })}>
                        {week.map((cell) => {
                          const day = grid.day({ value: cell.date })
                          return cell.hidden ? (
                            <td key={cell.date} />
                          ) : (
                            <td key={cell.date} mix={day}>
                              {day.state.label}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <picker.FormInput />
            </div>
            <p mix={field.description()}>When the invoice is due.</p>
            <div>
              <div mix={field.error({ match: "valueMissing" })}>
                Choose a due date.
              </div>
            </div>
          </field.Context>
        </div>
        <button type="submit">Submit</button>
      </form>
    )
  }
}

export { Example }
