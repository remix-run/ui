import type { Handle } from "@remix-run/component"
import { createWaterfall, type WaterfallData } from "@ui-sdk/remix/waterfall"

const requests: WaterfallData = [
  { value: "document", label: "/", start: 0, duration: 182 },
  { value: "styles", label: "app.css", start: 190, duration: 96 },
  { value: "script", label: "app.js", start: 192, duration: 410 },
  { value: "font", label: "inter.woff2", start: 300, duration: 220 },
  { value: "user", label: "api/user", start: 610, duration: 240 },
  { value: "avatar", label: "avatar.png", start: 860, duration: 150 },
]

const sizes: Record<string, string> = {
  document: "14 kB",
  styles: "8 kB",
  script: "212 kB",
  font: "48 kB",
  user: "1 kB",
  avatar: "36 kB",
}

function Example(handle: Handle) {
  const waterfall = createWaterfall(handle, {
    items: requests,
    getBarLabel: (request, { start, duration }) =>
      `${sizes[request.value]}, starts at ${start}, takes ${duration}`,
    onChange: () => handle.update(),
  })
  const axis = { maxTicks: 5 }
  return () => (
    <div aria-label="Network requests" mix={waterfall.mix.root()}>
      <div mix={waterfall.mix.headerRow()}>
        <div mix={waterfall.mix.columnHeader()}>Name</div>
        <div mix={waterfall.mix.columnHeader()}>Size</div>
        <div aria-label="Timeline" mix={waterfall.mix.columnHeader()}>
          <div mix={waterfall.mix.axis(axis)}>
            {waterfall.axis(axis).ticks.map(({ time }) => (
              <span key={time} mix={waterfall.mix.tick({ time })}>
                {waterfall.tick({ time }).label}
              </span>
            ))}
          </div>
          <span mix={waterfall.mix.mark({ time: 620 })}>DOMContentLoaded</span>
        </div>
      </div>
      {requests.map(({ value, label }) => (
        <div key={value} mix={waterfall.mix.row(value)}>
          <div mix={waterfall.mix.rowHeader({ value })}>{label}</div>
          <div mix={waterfall.mix.cell({ value, id: `size-${value}` })}>
            {sizes[value]}
          </div>
          <div mix={waterfall.mix.bar({ value })} />
        </div>
      ))}
    </div>
  )
}

export { Example }
