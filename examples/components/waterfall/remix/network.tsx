import type { Handle } from "remix/component"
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
  })
  const axis = waterfall.axis({ maxTicks: 5 })
  return () => (
    <div aria-label="Network requests" mix={waterfall}>
      <div mix={waterfall.headerRow()}>
        <div mix={waterfall.columnHeader()}>Name</div>
        <div mix={waterfall.columnHeader()}>Size</div>
        <div aria-label="Timeline" mix={waterfall.columnHeader()}>
          <div mix={axis}>
            {axis.state.ticks.map(({ time }) => {
              const tick = waterfall.tick({ time })
              return (
                <span key={time} mix={tick}>
                  {tick.state.label}
                </span>
              )
            })}
          </div>
          <span mix={waterfall.mark({ time: 620 })}>DOMContentLoaded</span>
        </div>
      </div>
      {requests.map(({ value, label }) => {
        const row = waterfall.row(value)
        return (
          <div key={value} mix={row}>
            <div mix={row.header()}>{label}</div>
            <div mix={row.cell({ id: `size-${value}` })}>{sizes[value]}</div>
            <div mix={row.bar()} />
          </div>
        )
      })}
    </div>
  )
}

export { Example }
