import type { Handle } from "remix/component"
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
  const select = createSelect(handle, {
    items: handle.props.items,
    value: handle.props.value,
    onValueChange(value) {
      if (value) {
        handle.props.onValueChange(value)
      }
    },
  })

  return () => {
    select.setOptions({
      items: handle.props.items,
      value: handle.props.value,
    })
    const selectValue = select.value()
    return (
      <>
        <button aria-label={handle.props.label} mix={select.trigger()}>
          <span mix={selectValue}>{selectValue.state.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        <div mix={select.content()}>
          {handle.props.items.map((item) => {
            const option = select.item({ value: item.value })
            return (
              <div key={item.value} mix={option}>
                {item.label}
                <span mix={option.indicator()}>
                  <Icon icon={Check} />
                </span>
              </div>
            )
          })}
        </div>
      </>
    )
  }
}

function Example(handle: Handle) {
  const calendar = createCalendar(handle, {
    defaultValue: "2026-10-16",
    min: "2024-01-01",
    max: "2028-12-31",
  })

  return () => {
    const [year, month] = calendar.state.month.split("-")
    const heading = calendar.heading()
    const grid = calendar.grid()
    return (
      <div mix={calendar}>
        <div data-slot="row">
          <h2 mix={heading}>{heading.state.label}</h2>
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
    )
  }
}

export { Example }
