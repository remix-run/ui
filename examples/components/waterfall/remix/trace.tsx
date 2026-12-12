import { on, type Handle } from "@remix-run/component"
import {
  createWaterfall,
  createWaterfallController,
  visibleWaterfallRows,
  type WaterfallData,
} from "@ui-sdk/remix/waterfall"

import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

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
  const log = useLog(handle)
  const spans = createWaterfallController()
  let expanded = ["checkout"]
  let value: string | null = null
  const options = () => ({
    items: trace,
    controller: spans,
    expanded,
    value,
    format: milliseconds,
    onExpandedChange(next: string[]) {
      expanded = next
      update()
    },
    onValueChange(next: string | null) {
      value = next
      update()
      log(`Selected ${next}`)
    },
  })
  const waterfall = createWaterfall(handle, {
    ...options(),
    onChange: () => handle.update(),
  })
  function update() {
    waterfall.instance.setOptions({ ...options(), id: waterfall.instance.id })
  }

  return () => (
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
      <div aria-label="Checkout trace" mix={waterfall.mix.root()}>
        <div mix={waterfall.mix.headerRow()}>
          <div mix={waterfall.mix.columnHeader()}>Span</div>
          <div aria-label="Timeline" mix={waterfall.mix.columnHeader()}>
            <div mix={waterfall.mix.axis()}>
              {waterfall.axis().ticks.map(({ time, label }) => (
                <span key={time} mix={waterfall.mix.tick({ time })}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
        {visibleWaterfallRows(trace, expanded).map(({ item }) => (
          <div key={item.value} mix={waterfall.mix.row(item.value)}>
            <div mix={waterfall.mix.rowHeader({ value: item.value })}>
              {item.children && (
                <span mix={waterfall.mix.indicator({ value: item.value })}>
                  <Icon icon={ChevronRight} />
                </span>
              )}
              {item.label}
            </div>
            <div mix={waterfall.mix.bar({ value: item.value })} />
          </div>
        ))}
      </div>
    </div>
  )
}

export { Example }
