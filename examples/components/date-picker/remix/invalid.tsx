import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const picker = createDatePicker(handle, {
    defaultValue: "2026-10-16",
  })
  return () => {
    const grid = picker.grid()
    const heading = picker.heading()
    const hint = picker.hint()
    return (
      <div mix={picker}>
        <div data-slot="row">
          <input aria-label="Due date" mix={picker.input()} />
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
        <p mix={hint}>{`Like ${hint.state.example}`}</p>
        <picker.FormInput />
      </div>
    )
  }
}

export { Example }
