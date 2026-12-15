import { on, type Handle } from "remix/component"
import { createWaterfall, type WaterfallData } from "@ui-sdk/remix/waterfall"

import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const trace: WaterfallData = [
  {
    value: "render",
    label: "render /dashboard",
    start: 0,
    duration: 1200,
    children: [
      { value: "session", label: "session", start: 20, duration: 80 },
      { value: "metrics", label: "metrics", start: 110, duration: 640 },
      { value: "alerts", label: "alerts", start: 110, duration: 260 },
      { value: "html", label: "stream html", start: 760, duration: 420 },
    ],
  },
]

const spans = [trace[0], ...trace[0].children!]
const full: [number, number] = [0, 1200]

function zoomed([start, end]: [number, number], factor: number) {
  const center = (start + end) / 2
  const half = Math.min(((end - start) * factor) / 2, full[1] / 2)
  const from = Math.min(Math.max(full[0], center - half), full[1] - half * 2)
  return [from, from + half * 2] as [number, number]
}

function Example(handle: Handle) {
  let range = full

  const waterfall = createWaterfall(handle, {
    items: trace,
    defaultExpanded: ["render"],
    defaultValue: "metrics",
    range,
  })
  function setRange(next: [number, number]) {
    range = next
    handle.update()
  }

  return () => {
    waterfall.setOptions({ range })
    const axis = waterfall.axis()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              setRange(zoomed(range, 0.5))
            })}
          >
            Zoom In
          </button>
          <button
            type="button"
            mix={on("click", () => {
              setRange(zoomed(range, 2))
            })}
          >
            Zoom Out
          </button>
          <button
            type="button"
            mix={on("click", () => {
              setRange(full)
            })}
          >
            Reset
          </button>
        </div>
        <div aria-label="Dashboard render" mix={waterfall}>
          <div mix={waterfall.headerRow()}>
            <div mix={waterfall.columnHeader()}>Span</div>
            <div aria-label="Timeline" mix={waterfall.columnHeader()}>
              <div mix={axis}>
                {axis.state.ticks.map(({ time, label }) => (
                  <span key={time} mix={waterfall.tick({ time })}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {spans.map((item) => {
            const row = waterfall.row(item.value)
            return (
              <div key={item.value} mix={row}>
                <div mix={row.header()}>
                  {item.children && (
                    <span mix={row.indicator()}>
                      <Icon icon={ChevronRight} />
                    </span>
                  )}
                  {item.label}
                </div>
                <div mix={row.bar()} />
              </div>
            )
          })}
        </div>
      </div>
    )
  }
}

export { Example }
