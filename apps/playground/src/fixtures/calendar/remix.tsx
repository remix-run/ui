import { createRoot, on, type Handle } from "remix/component"
import {
  createCalendar,
  createCalendarController,
  type CalendarValue,
} from "@ui-sdk/remix/calendar"
import {
  calendarAction,
  calendarFixture,
  calendarOptions,
} from "tests/fixtures/calendar.ts"

function Fixture(handle: Handle) {
  const controller = createCalendarController()
  const { controlled, selects, lang, defaultValue, defaultMonth, ...options } =
    calendarOptions()
  const f = calendarFixture
  let action = ""
  let value: CalendarValue = defaultValue
  let month = defaultMonth ?? calendarFixture.today.slice(0, 7)

  const cal = createCalendar(handle, {
    today: f.today,
    controller,
    ...options,
    ...(controlled ? { value, month } : { defaultValue, defaultMonth }),
    onValueChange: (next, details) => {
      value = next
      action = calendarAction("value", next, details.reason)
      handle.update()
    },
    onMonthChange: (next, details) => {
      month = next
      action = calendarAction("month", next, details.reason)
      handle.update()
    },
  })

  return () => {
    if (controlled) {
      cal.setOptions({ value, month })
    }
    const monthCount = options.months ?? 1
    const calHeading = cal.heading()
    const monthSelect = cal.monthSelect()
    const yearSelect = cal.yearSelect()
    return (
      <div class="fixture" lang={lang}>
        <button>Before</button>
        <div class="calendar" mix={cal.root()}>
          <div class="calendar-header">
            <button class="calendar-step" mix={cal.previous()}>
              ‹
            </button>
            <h2 class="calendar-heading" mix={calHeading}>
              {calHeading.state.label}
            </h2>
            {selects ? (
              <>
                <select mix={monthSelect}>
                  {monthSelect.state.options.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
                <select mix={yearSelect}>
                  {yearSelect.state.options.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </>
            ) : null}
            <button class="calendar-step" mix={cal.next()}>
              ›
            </button>
          </div>
          <div class="calendar-months">
            {Array.from({ length: monthCount }, (_, offset) => {
              const grid = cal.grid({ offset })
              return (
                <table key={offset} class="calendar-grid" mix={grid}>
                  <thead>
                    <tr mix={grid.weekdays()}>
                      {grid.state.weekdays.map((weekday, index) => {
                        const day = grid.weekday({ index })
                        return (
                          <th key={weekday} scope="col" mix={day}>
                            {day.state.label}
                          </th>
                        )
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {grid.state.weeks.map((week, weekIndex) => (
                      <tr
                        key={week[0]!.date}
                        mix={grid.week({ index: weekIndex })}
                      >
                        {week.map((cell) => {
                          const calDay = grid.day({ value: cell.date })
                          return cell.hidden ? (
                            <td key={cell.date} />
                          ) : (
                            <td key={cell.date} mix={calDay}>
                              {calDay.state.label}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            })}
          </div>
        </div>
        <button mix={on("click", () => controller.focus(f.controller.date))}>
          {f.controller.label}
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
