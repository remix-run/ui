import { createRoot, type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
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

  return () => (
    <div aria-label={waterfallFixture.label} mix={waterfall.mix.root()}>
      {variant.columns && (
        <div mix={waterfall.mix.headerRow()}>
          <div mix={waterfall.mix.columnHeader()}>Name</div>
          <div mix={waterfall.mix.columnHeader()}>Status</div>
          <div aria-label="Timeline" mix={waterfall.mix.columnHeader()}>
            <div mix={waterfall.mix.axis(axis)}>
              {waterfall.axis(axis).ticks.map(({ time }) => (
                <span key={time} mix={waterfall.mix.tick({ time })}>
                  {waterfall.tick({ time }).label}
                </span>
              ))}
            </div>
            <span
              mix={waterfall.mix.mark({ time: waterfallFixture.mark.time })}
            >
              {waterfallFixture.mark.label}
            </span>
          </div>
        </div>
      )}
      {spans.map((span) => {
        const props = { value: span.value }
        return (
          waterfall.row(span.value).present && (
            <div key={span.value} mix={waterfall.mix.row(span.value)}>
              <div mix={waterfall.mix.rowHeader(props)}>
                {span.children && <span mix={waterfall.mix.indicator(props)} />}
                {span.label}
              </div>
              {variant.columns && (
                <div
                  mix={waterfall.mix.cell({
                    id: `status-${span.value}`,
                    ...props,
                  })}
                >
                  {span.status}
                </div>
              )}
              <div mix={waterfall.mix.bar(props)} />
            </div>
          )
        )
      })}
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Waterfall variant={variant} env={env} />)
  )
}

export { mount }
