import { on, type Handle } from "remix/component"
import {
  createWaterfall,
  createWaterfallController,
  visibleWaterfallRows,
  type WaterfallData,
} from "@ui-sdk/remix/waterfall"

import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const trace: WaterfallData = [
  {
    value: "checkout",
    label: "POST /checkout",
    start: 0,
    duration: 920,
    children: [
      { value: "auth", label: "auth.verify", start: 12, duration: 64 },
      {
        value: "cart",
        label: "cart.load",
        start: 80,
        duration: 310,
        children: [
          {
            value: "cart-db",
            label: "db.query carts",
            start: 96,
            duration: 140,
          },
          {
            value: "prices",
            label: "pricing.quote",
            start: 240,
            duration: 136,
          },
        ],
      },
      {
        value: "payment",
        label: "payments.charge",
        start: 400,
        duration: 470,
        children: [
          { value: "fraud", label: "fraud.score", start: 410, duration: 120 },
          {
            value: "gateway",
            label: "gateway.capture",
            start: 540,
            duration: 310,
          },
        ],
      },
      { value: "email", label: "email.enqueue", start: 880, duration: 30 },
    ],
  },
]

const milliseconds = {
  style: "unit",
  unit: "millisecond",
  unitDisplay: "narrow",
} as const

function Example(handle: Handle) {
  const log = getLog(handle)
  const spans = createWaterfallController()
  let expanded = ["checkout"]
  let value: string | null = null

  const waterfall = createWaterfall(handle, {
    items: trace,
    controller: spans,
    expanded,
    value,
    format: milliseconds,
    onExpandedChange(next) {
      expanded = next
      handle.update()
    },
    onValueChange(next) {
      value = next
      handle.update()
      log(`Selected ${next}`)
    },
  })

  return () => {
    waterfall.setOptions({ expanded, value })
    const axis = waterfall.axis()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              spans.expandAll()
            })}
          >
            Expand All
          </button>
          <button
            type="button"
            mix={on("click", () => {
              spans.collapseAll()
            })}
          >
            Collapse All
          </button>
        </div>
        <div aria-label="Checkout trace" mix={waterfall}>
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
          {visibleWaterfallRows(trace, expanded).map(({ item }) => {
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
