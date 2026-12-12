import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "@remix-run/component"
import { createDatePicker } from "@ui-sdk/remix/date-picker"
import {
  datePickerAction,
  datePickerFixture,
  datePickerOptions,
} from "tests/fixtures/date-picker.ts"

function Fixture(handle: Handle) {
  const { lang, ...options } = datePickerOptions()
  const f = datePickerFixture
  const range = options.mode === "range"
  const preset = range ? f.rangePreset : f.preset
  let action = ""
  let submitted = ""

  const picker = createDatePicker(handle, {
    today: f.today,
    name: range ? undefined : f.name,
    startName: range ? "start" : undefined,
    endName: range ? "end" : undefined,
    ...options,
    onValueChange: (next, details) => {
      action = datePickerAction("value", next, details.reason)
      handle.update()
    },
    onOpenChange: (next, details) => {
      action = datePickerAction("open", next, details.reason)
      handle.update()
    },
    onChange: () => handle.update(),
  })

  return () => {
    const gridState = picker.grid({ offset: 0, id: "0" })
    const renderPopup = () => {
      const inner = (
        <div class="date-picker-content" mix={picker.mix.content()}>
          <div class="calendar-header">
            <button class="calendar-step" mix={picker.mix.previous()}>
              ‹
            </button>
            <h2 class="calendar-heading" mix={picker.mix.heading()}>
              {picker.heading.label}
            </h2>
            <button class="calendar-step" mix={picker.mix.next()}>
              ›
            </button>
          </div>
          <table
            class="calendar-grid"
            mix={picker.mix.grid({ offset: 0, id: "0" })}
          >
            <thead>
              <tr mix={picker.mix.weekdays({ id: "0" })}>
                {gridState.weekdays.map((weekday, index) => (
                  <th
                    key={weekday}
                    scope="col"
                    mix={picker.mix.weekday({ index, id: `0-${index}` })}
                  >
                    {picker.weekday({ index, id: `0-${index}` }).label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {gridState.weeks.map((week, weekIndex) => (
                <tr
                  key={week[0]!.date}
                  mix={picker.mix.week({ id: `0-${weekIndex}` })}
                >
                  {week.map((cell) =>
                    cell.hidden ? (
                      <td key={cell.date} />
                    ) : (
                      <td
                        key={cell.date}
                        mix={picker.mix.day({ value: cell.date, offset: 0 })}
                      >
                        {picker.day({ value: cell.date, offset: 0 }).label}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <button
            mix={picker.mix.preset({
              value: preset.value as never,
              id: JSON.stringify(preset.value),
            })}
          >
            {preset.label}
          </button>
        </div>
      )
      return picker.viewport.present ? (
        <div mix={picker.mix.viewport()}>{inner}</div>
      ) : (
        inner
      )
    }

    return (
      <div class="fixture" lang={lang}>
        <button>Before</button>
        <form
          mix={on("submit", (event) => {
            event.preventDefault()
            submitted = JSON.stringify([...new FormData(event.currentTarget)])
            handle.update()
          })}
        >
          <label for="date-start">{range ? "Stay" : "Due date"}</label>
          <div class="date-picker" mix={picker.mix.root()}>
            <input
              id="date-start"
              aria-label={range ? "Start date" : undefined}
              mix={picker.mix.input({ id: "start" })}
            />
            {range ? (
              <input
                aria-label="End date"
                mix={picker.mix.input({ end: true, id: "end" })}
              />
            ) : null}
            <button mix={picker.mix.trigger()}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <rect x="2" y="3" width="12" height="11" rx="1.5" />
                <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" />
              </svg>
            </button>
            {picker.clear.present ? (
              <button mix={picker.mix.clear()}>Clear</button>
            ) : null}
            <span class="date-picker-hint" mix={picker.mix.hint()}>
              {picker.hint.placeholder}
            </span>
            {picker.content.present
              ? placePopup(options.container, renderPopup())
              : null}
            <input mix={picker.mix.hiddenInput({ id: "start" })} />
            {range ? (
              <input mix={picker.mix.hiddenInput({ end: true, id: "end" })} />
            ) : null}
          </div>
          <button type="submit">Submit</button>
          <button type="reset">Reset</button>
        </form>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Submitted">
          {submitted}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
