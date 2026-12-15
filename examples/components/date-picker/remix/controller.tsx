import {
  createDatePickerController,
  createDatePicker,
} from "@ui-sdk/remix/date-picker"
import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

const controller = createDatePickerController()
function Example(handle: Handle) {
  const picker = createDatePicker(handle, {
    controller,
    defaultValue: "2026-10-16",
  })
  return () => {
    const hint = picker.hint()
    const grid = picker.grid()
    const heading = picker.heading()
    return (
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
        <div mix={picker}>
          <div data-slot="row">
            <input aria-label="Due date" mix={picker.input()} />
            <button data-variant="ghost" mix={picker.trigger()}>
              <Icon icon={Calendar} />
            </button>
          </div>
          <p mix={hint}>{hint.state.placeholder}</p>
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
      </div>
    )
  }
}

export { Example }
