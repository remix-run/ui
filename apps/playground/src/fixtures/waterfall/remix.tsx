import { createRoot, on, type Handle } from "remix/component"
import {
  createWaterfall,
  createWaterfallController,
} from "@ui-sdk/remix/waterfall"
import {
  describeWaterfall,
  flatWaterfall,
  waterfallFixture,
  waterfallOptions,
} from "tests/fixtures/waterfall.ts"

const controller = createWaterfallController()
const spans = flatWaterfall(waterfallFixture.items)

function Fixture(handle: Handle) {
  let action = ""
  const { cancel, range: startRange, ...options } = waterfallOptions()
  let range = startRange

  const wf = createWaterfall(handle, {
    items: waterfallFixture.items,
    controller,
    range,
    ...options,
    onValueChange: (value) => {
      action = describeWaterfall("selected", value)
      handle.update()
    },
    onExpandedChange: (expanded, details) => {
      if (
        cancel &&
        expanded.includes(cancel) &&
        !controller.isExpanded(cancel)
      ) {
        return details.cancel()
      }
      action = describeWaterfall("expanded", expanded)
      handle.update()
    },
  })

  return () => {
    wf.setOptions({ range })
    const axis = wf.axis()
    return (
      <div class="fixture">
        <button>Before</button>
        <div aria-label={waterfallFixture.label} mix={wf.root()}>
          <div mix={wf.headerRow()}>
            <div mix={wf.columnHeader()}>Name</div>
            <div mix={wf.columnHeader()}>Status</div>
            <div aria-label="Timeline" mix={wf.columnHeader()}>
              <div mix={axis}>
                {axis.state.ticks.map((tick) => {
                  const wfTick = wf.tick({ time: tick.time })
                  return (
                    <span key={tick.time} mix={wfTick}>
                      {wfTick.state.label}
                    </span>
                  )
                })}
              </div>
              <span mix={wf.mark({ time: waterfallFixture.mark.time })}>
                {waterfallFixture.mark.label}
              </span>
            </div>
          </div>
          {spans.map((span) => {
            const row = wf.row(span.value)
            return row.present ? (
              <div key={span.value} mix={row}>
                <div mix={wf.rowHeader({ value: span.value })}>
                  {span.children ? (
                    <span mix={wf.indicator({ value: span.value })} />
                  ) : null}
                  {span.label}
                </div>
                <div
                  mix={wf.cell({
                    id: `status-${span.value}`,
                    value: span.value,
                  })}
                >
                  {span.status}
                </div>
                <div mix={wf.bar({ value: span.value })} />
              </div>
            ) : null
          })}
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <button
          mix={on("click", () => {
            controller.expandAll()
          })}
        >
          Expand all
        </button>
        <button
          mix={on("click", () => {
            controller.collapseAll()
          })}
        >
          Collapse all
        </button>
        <button mix={on("click", () => controller.reveal("flags"))}>
          Reveal flags
        </button>
        <button
          mix={on("click", () => {
            range = [500, 1000]
            handle.update()
          })}
        >
          Zoom
        </button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
