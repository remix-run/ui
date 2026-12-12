import { useLog } from "../../../shared/remix/log"
import { Calendar, ChevronLeft, ChevronRight } from "lucide"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import { Icon } from "../../../shared/remix/icon"
import { Portal, ref, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const datePicker = createDatePicker(handle, {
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
    onChange: () => handle.update(),
  })
  let container: HTMLDivElement | undefined
  const destination = ref((element: HTMLDivElement) => {
    container = element
    handle.update()
  })
  const anchor = `date-picker-field-${handle.id}`
  const placement = {
    anchor: `[id="${anchor}"]`,
    sideOffset: 6,
    collisionPadding: 16,
    keepMounted: true,
  } as const

  return () => (
    <div data-slot="stack" mix={datePicker.mix.root()}>
      <div data-slot="row" id={anchor}>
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
      <div mix={destination} />
      {container && datePicker.content(placement).present && (
        <Portal container={container}>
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
        </Portal>
      )}
      <input mix={datePicker.mix.hiddenInput({ id: "start" })} />
    </div>
  )
}

export { Example }
