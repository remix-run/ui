import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "remix/component"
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
  })

  return () => {
    const content = picker.content()
    const hint = picker.hint()
    const grid = picker.grid()
    const renderPopup = () => {
      const heading = picker.heading()
      const inner = (
        <div class="date-picker-content" mix={content}>
          <div class="calendar-header">
            <button class="calendar-step" mix={picker.previous()}>
              ‹
            </button>
            <h2 class="calendar-heading" mix={heading}>
              {heading.state.label}
            </h2>
            <button class="calendar-step" mix={picker.next()}>
              ›
            </button>
          </div>
          <table class="calendar-grid" mix={grid}>
            <thead>
              <tr mix={grid.weekdays()}>
                {grid.state.weekdays.map((weekday, index) => {
                  const column = grid.weekday({ index })
                  return (
                    <th key={weekday} scope="col" mix={column}>
                      {column.state.label}
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {grid.state.weeks.map((week, weekIndex) => (
                <tr key={week[0]!.date} mix={grid.week({ index: weekIndex })}>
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
          <button
            mix={picker.preset({
              value: preset.value as never,
              id: JSON.stringify(preset.value),
            })}
          >
            {preset.label}
          </button>
        </div>
      )
      const pickerViewport = picker.viewport()
      return pickerViewport.present ? (
        <div mix={pickerViewport}>{inner}</div>
      ) : (
        inner
      )
    }

    const pickerClear = picker.clear()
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
          <div class="date-picker" mix={picker.root()}>
            <input
              id="date-start"
              aria-label={range ? "Start date" : undefined}
              mix={picker.input()}
            />
            {range ? (
              <input aria-label="End date" mix={picker.input({ end: true })} />
            ) : null}
            <button mix={picker.trigger()}>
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
            {pickerClear.present ? (
              <button mix={pickerClear}>Clear</button>
            ) : null}
            <span class="date-picker-hint" mix={hint}>
              {hint.state.placeholder}
            </span>
            {content.present
              ? placePopup(options.container, renderPopup())
              : null}
            <input mix={picker.hiddenInput()} />
            {range ? <input mix={picker.hiddenInput({ end: true })} /> : null}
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
