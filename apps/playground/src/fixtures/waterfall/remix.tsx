import { createRoot, on, type Handle } from "@remix-run/component"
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
  let syncing = false

  const buildOptions = () => ({
    items: waterfallFixture.items,
    controller,
    range,
    ...options,
    onValueChange: (value: string | null) => {
      action = describeWaterfall("selected", value)
      handle.update()
    },
    onExpandedChange: (
      expanded: readonly string[],
      details: { cancel: () => void }
    ) => {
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

  const wf = createWaterfall(handle, {
    ...buildOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  return () => {
    syncing = true
    try {
      wf.instance.setOptions({ ...buildOptions(), id: wf.instance.id })
    } finally {
      syncing = false
    }
    return (
      <div class="fixture">
        <button>Before</button>
        <div aria-label={waterfallFixture.label} mix={wf.mix.root()}>
          <div mix={wf.mix.headerRow()}>
            <div mix={wf.mix.columnHeader()}>Name</div>
            <div mix={wf.mix.columnHeader()}>Status</div>
            <div aria-label="Timeline" mix={wf.mix.columnHeader()}>
              <div mix={wf.mix.axis()}>
                {wf.axis.ticks.map((tick) => (
                  <span key={tick.time} mix={wf.mix.tick({ time: tick.time })}>
                    {wf.tick({ time: tick.time }).label}
                  </span>
                ))}
              </div>
              <span mix={wf.mix.mark({ time: waterfallFixture.mark.time })}>
                {waterfallFixture.mark.label}
              </span>
            </div>
          </div>
          {spans.map((span) =>
            wf.row(span.value).present ? (
              <div key={span.value} mix={wf.mix.row(span.value)}>
                <div mix={wf.mix.rowHeader({ value: span.value })}>
                  {span.children ? (
                    <span mix={wf.mix.indicator({ value: span.value })} />
                  ) : null}
                  {span.label}
                </div>
                <div
                  mix={wf.mix.cell({
                    id: `status-${span.value}`,
                    value: span.value,
                  })}
                >
                  {span.status}
                </div>
                <div mix={wf.mix.bar({ value: span.value })} />
              </div>
            ) : null
          )}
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
