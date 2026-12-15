import { createRoot, type Handle } from "remix/component"
import {
  createWaterfall,
  createWaterfallController,
} from "@ui-sdk/remix/waterfall"
import { flatWaterfall, waterfallFixture } from "tests/fixtures/waterfall.ts"
import { kitchenSink, type Env } from "./shell"
import { barLabels, formats, items, type Variant } from "./variants"

const spans = flatWaterfall(items)
const axis = { maxTicks: 4 }

function Waterfall(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const controller = createWaterfallController()
  const waterfall = createWaterfall(handle, {
    items,
    controller,
    range: variant.range,
    format: variant.format && formats[variant.format],
    getBarLabel: variant.barLabel && barLabels[variant.barLabel],
    ...variant.options,
    onValueChange: (value, details) =>
      env.log(`valueChange ${value} (${details.reason})`),
    onExpandedChange: (expanded, details) =>
      env.log(`expandedChange [${expanded}] (${details.reason})`),
  })

  if (variant.controller) {
    env.controls([
      ["expandAll()", () => controller.expandAll()],
      ["collapseAll()", () => controller.collapseAll()],
      ["reveal('flags')", () => controller.reveal("flags")],
    ])
  }

  return () => {
    const ruler = waterfall.axis(axis)
    return (
      <div aria-label={waterfallFixture.label} mix={waterfall.root()}>
        {variant.columns && (
          <div mix={waterfall.headerRow()}>
            <div mix={waterfall.columnHeader()}>Name</div>
            <div mix={waterfall.columnHeader()}>Status</div>
            <div aria-label="Timeline" mix={waterfall.columnHeader()}>
              <div mix={ruler}>
                {ruler.state.ticks.map(({ time }) => {
                  const waterfallTick = waterfall.tick({ time })
                  return (
                    <span key={time} mix={waterfallTick}>
                      {waterfallTick.state.label}
                    </span>
                  )
                })}
              </div>
              <span mix={waterfall.mark({ time: waterfallFixture.mark.time })}>
                {waterfallFixture.mark.label}
              </span>
            </div>
          </div>
        )}
        {spans.map((span) => {
          const props = { value: span.value }
          const row = waterfall.row(span.value)
          return (
            row.present && (
              <div key={span.value} mix={row}>
                <div mix={waterfall.rowHeader(props)}>
                  {span.children && <span mix={waterfall.indicator(props)} />}
                  {span.label}
                </div>
                {variant.columns && (
                  <div
                    mix={waterfall.cell({
                      id: `status-${span.value}`,
                      ...props,
                    })}
                  >
                    {span.status}
                  </div>
                )}
                <div mix={waterfall.bar(props)} />
              </div>
            )
          )
        })}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Waterfall variant={variant} env={env} />)
  )
}

export { mount }
