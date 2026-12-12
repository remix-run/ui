import { on, ref, type Handle } from "@remix-run/component"
import {
  createWaterfall,
  visibleWaterfallRows,
  type WaterfallData,
} from "@ui-sdk/remix/waterfall"

import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const trace: WaterfallData = Array.from({ length: 2000 }, (_, job) => ({
  value: `job-${job + 1}`,
  label: `job ${job + 1}`,
  start: job * 4,
  duration: 60,
  children: Array.from({ length: 4 }, (_, step) => ({
    value: `job-${job + 1}/step-${step + 1}`,
    label: `step ${step + 1}`,
    start: job * 4 + step * 15,
    duration: 15,
  })),
}))

const range: [number, number] = [0, 400]
const row = 32
const height = 288

function Example(handle: Handle) {
  let scroller: HTMLDivElement | null = null
  let scrollTop = 0
  let expanded = ["job-1"]
  let rows = visibleWaterfallRows(trace, expanded)
  const options = () => ({
    items: trace,
    range,
    expanded,
    onExpandedChange(next: string[]) {
      expanded = next
      rows = visibleWaterfallRows(trace, expanded)
      waterfall.instance.setOptions({ ...options(), id: waterfall.instance.id })
      handle.update()
    },
    onHighlight(_value: string | null, { index }: { index: number }) {
      if (!scroller) {
        return
      }
      const top = index * row
      if (top < scroller.scrollTop) {
        scroller.scrollTop = top
      } else if (top + row > scroller.scrollTop + scroller.clientHeight) {
        scroller.scrollTop = top + row - scroller.clientHeight
      }
      scrollTop = scroller.scrollTop
      handle.update()
    },
  })
  const waterfall = createWaterfall(handle, options())

  return () => {
    const start = Math.max(0, Math.floor(scrollTop / row) - 4)
    const end = Math.min(rows.length, Math.ceil((scrollTop + height) / row) + 4)
    return (
      <div
        data-slot="scroll"
        mix={[
          ref((node) => {
            scroller = node
          }),
          on("scroll", (event) => {
            scrollTop = event.currentTarget.scrollTop
            handle.update()
          }),
        ]}
      >
        <div
          aria-label="Build trace"
          aria-rowcount={rows.length}
          mix={waterfall.mix.root()}
          style={{ height: rows.length * row }}
        >
          {rows.slice(start, end).map(({ item, index }) => (
            <div
              key={item.value}
              mix={waterfall.mix.row(item.value)}
              aria-rowindex={index + 1}
              style={{ top: index * row }}
            >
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
}

export { Example }
