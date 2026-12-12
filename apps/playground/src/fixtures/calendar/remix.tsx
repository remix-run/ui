import { createRoot, on, type Handle } from "@remix-run/component"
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
  let syncing = false

  const buildOptions = () => ({
    today: f.today,
    controller,
    ...options,
    ...(controlled ? { value, month } : { defaultValue, defaultMonth }),
    onValueChange: (next: CalendarValue, details: { reason: string }) => {
      value = next
      action = calendarAction("value", next, details.reason)
      handle.update()
    },
    onMonthChange: (next: string, details: { reason: string }) => {
      month = next
      action = calendarAction("month", next, details.reason)
      handle.update()
    },
  })

  const cal = createCalendar(handle, {
    ...buildOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  return () => {
    if (controlled) {
      syncing = true
      try {
        cal.instance.setOptions({ ...buildOptions(), id: cal.instance.id })
      } finally {
        syncing = false
      }
    }
    const monthCount = options.months ?? 1
    return (
      <div class="fixture" lang={lang}>
        <button>Before</button>
        <div class="calendar" mix={cal.mix.root()}>
          <div class="calendar-header">
            <button class="calendar-step" mix={cal.mix.previous()}>
              ‹
            </button>
            <h2 class="calendar-heading" mix={cal.mix.heading()}>
              {cal.heading.label}
            </h2>
            {selects ? (
              <>
                <select mix={cal.mix.monthSelect()}>
                  {cal.monthSelect.options.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
                <select mix={cal.mix.yearSelect()}>
                  {cal.yearSelect.options.map((option) => (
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
            <button class="calendar-step" mix={cal.mix.next()}>
              ›
            </button>
          </div>
          <div class="calendar-months">
            {Array.from({ length: monthCount }, (_, offset) => {
              const gridState = cal.grid({ offset, id: String(offset) })
              return (
                <table
                  key={offset}
                  class="calendar-grid"
                  mix={cal.mix.grid({ offset, id: String(offset) })}
                >
                  <thead>
                    <tr mix={cal.mix.weekdays({ id: String(offset) })}>
                      {gridState.weekdays.map((weekday, index) => (
                        <th
                          key={weekday}
                          scope="col"
                          mix={cal.mix.weekday({
                            index,
                            id: `${offset}-${index}`,
                          })}
                        >
                          {
                            cal.weekday({ index, id: `${offset}-${index}` })
                              .label
                          }
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {gridState.weeks.map((week, weekIndex) => (
                      <tr
                        key={week[0]!.date}
                        mix={cal.mix.week({ id: `${offset}-${weekIndex}` })}
                      >
                        {week.map((cell) =>
                          cell.hidden ? (
                            <td key={cell.date} />
                          ) : (
                            <td
                              key={cell.date}
                              mix={cal.mix.day({ value: cell.date, offset })}
                            >
                              {cal.day({ value: cell.date, offset }).label}
                            </td>
                          )
                        )}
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
