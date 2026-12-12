import type { Handle } from "@remix-run/component"
import { createCalendar } from "@ui-sdk/remix/calendar"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
].map((label, index) => ({ value: String(index + 1).padStart(2, "0"), label }))
const years = ["2024", "2025", "2026", "2027", "2028"].map((year) => ({
  value: year,
  label: year,
}))

function MonthPart(
  handle: Handle<{
    items: typeof months
    label: string
    value: string
    onValueChange: (value: string) => void
  }>
) {
  const options = () => ({
    items: handle.props.items,
    value: handle.props.value,
    onValueChange(value: string | null) {
      if (value) {
        handle.props.onValueChange(value)
      }
    },
  })
  let value = handle.props.value
  const select = createSelect(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  return () => {
    if (value !== handle.props.value) {
      value = handle.props.value
      handle.queueTask(() => {
        if (!handle.signal.aborted) {
          select.instance.setOptions({ ...options(), id: select.instance.id })
        }
      })
    }
    return (
      <>
        <button aria-label={handle.props.label} mix={select.mix.trigger()}>
          <span mix={select.mix.value()}>{select.value.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content().present && (
          <div mix={select.mix.content()}>
            {handle.props.items.map((item) => {
              const indicator = { item: select.api.internal.keyOf(item.value) }
              return (
                <div
                  key={item.value}
                  mix={select.mix.item({ value: item.value })}
                >
                  {item.label}
                  {select.itemIndicator(indicator).present && (
                    <span mix={select.mix.itemIndicator(indicator)}>
                      <Icon icon={Check} />
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </>
    )
  }
}

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    defaultValue: "2026-10-16",
    min: "2024-01-01",
    max: "2028-12-31",
    onChange: () => handle.update(),
  })

  return () => {
    const [year, month] = calendar.state.month.split("-")
    return (
      <div mix={calendar.mix.root()}>
        <div data-slot="row">
          <h2 mix={calendar.mix.heading()}>{calendar.heading.label}</h2>
          <MonthPart
            items={months}
            label="Month"
            value={month!}
            onValueChange={(next) => calendar.api.setMonth(`${year}-${next}`)}
          />
          <MonthPart
            items={years}
            label="Year"
            value={year!}
            onValueChange={(next) => calendar.api.setMonth(`${next}-${month}`)}
          />
        </div>
        <table mix={calendar.mix.grid({ offset: 0, id: "0" })}>
          <thead>
            <tr mix={calendar.mix.weekdays({ id: "0" })}>
              {calendar
                .grid({ offset: 0, id: "0" })
                .weekdays.map((_, index) => {
                  const props = { index, offset: 0, id: `${0}-${index}` }
                  return (
                    <th
                      key={index}
                      scope="col"
                      mix={calendar.mix.weekday(props)}
                    >
                      {calendar.weekday(props).label}
                    </th>
                  )
                })}
            </tr>
          </thead>
          <tbody>
            {calendar.grid({ offset: 0, id: "0" }).weeks.map((week, index) => (
              <tr key={index} mix={calendar.mix.week({ id: `${0}-${index}` })}>
                {week.map((cell) => {
                  const props = { value: cell.date, offset: 0 }
                  return cell.hidden ? (
                    <td key={cell.date} />
                  ) : (
                    <td key={cell.date} mix={calendar.mix.day(props)}>
                      {calendar.day(props).label}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}

export { Example }
