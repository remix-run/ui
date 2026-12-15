import { on, ref, type Handle } from "remix/component"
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
const rowHeight = 32
const height = 288

function Example(handle: Handle) {
  let scroller: HTMLDivElement | null = null
  let scrollTop = 0
  let expanded = ["job-1"]
  let rows = visibleWaterfallRows(trace, expanded)

  const waterfall = createWaterfall(
    { id: handle.id, signal: handle.signal },
    {
      items: trace,
      range,
      expanded,
      onExpandedChange(next) {
        expanded = next
        rows = visibleWaterfallRows(trace, expanded)
        handle.update()
      },
      onHighlight(_value, { index }) {
        if (!scroller) {
          return
        }
        const top = index * rowHeight
        if (top < scroller.scrollTop) {
          scroller.scrollTop = top
        } else if (
          top + rowHeight >
          scroller.scrollTop + scroller.clientHeight
        ) {
          scroller.scrollTop = top + rowHeight - scroller.clientHeight
        }
        scrollTop = scroller.scrollTop
        handle.update()
      },
    }
  )

  return () => {
    waterfall.setOptions({ expanded })
    const start = Math.max(0, Math.floor(scrollTop / rowHeight) - 4)
    const end = Math.min(
      rows.length,
      Math.ceil((scrollTop + height) / rowHeight) + 4
    )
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
          mix={waterfall}
          style={{ height: rows.length * rowHeight }}
        >
          {rows.slice(start, end).map(({ item, index }) => {
            const row = waterfall.row(item.value)
            return (
              <div
                key={item.value}
                mix={row}
                aria-rowindex={index + 1}
                style={{ top: index * rowHeight }}
              >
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
