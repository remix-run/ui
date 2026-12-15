import { getLog } from "../../../shared/remix/log"
import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { Portal, ref, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const picker = createDatePicker(handle, {
    defaultOpen: false,
    presentation: "auto",
    onOpenChange(open, details) {
      log(`${open ? "Opened" : "Closed"} (${details.reason})`)
    },
    onOpenChangeComplete(open) {
      if (!open) {
        log("Finished closing")
      }
    },
    onMonthChange(month, details) {
      log(`Showing ${month} (${details.reason})`)
    },
  })
  let container: HTMLDivElement | undefined
  const destination = ref((element: HTMLDivElement) => {
    container = element
    handle.update()
  })
  const placement = {
    sideOffset: 6,
    collisionPadding: 16,
    keepMounted: true,
  } as const

  return () => {
    const hint = picker.hint()
    const grid = picker.grid()
    const content = picker.content(placement)
    const heading = picker.heading()
    return (
      <div data-slot="stack" mix={picker}>
        <div data-slot="row" mix={picker.anchor()}>
          <input aria-label="Due date" mix={picker.input()} />
          <button data-variant="ghost" mix={picker.trigger()}>
            <Icon icon={Calendar} />
          </button>
        </div>
        <p mix={hint}>{hint.state.placeholder}</p>
        <div mix={destination} />
        {container && content.present && (
          <Portal container={container}>
            <div mix={content}>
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
          </Portal>
        )}
        <picker.FormInput />
      </div>
    )
  }
}

export { Example }
