import type { Handle } from "@remix-run/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const delays = [
  { value: 0, label: "No delay" },
  { value: 2000, label: "2000 ms delay" },
]

const tags = Array.from(
  { length: 20 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

function Area(handle: Handle<{ delay: (typeof delays)[number] }>) {
  const area = createScrollArea(handle, {
    type: "scroll",
    scrollHideDelay: handle.props.delay.value,
  })
  const bar = { id: "vertical", orientation: "vertical" } as const
  return () => (
    <div data-slot="stack">
      <span data-slot="hint">{handle.props.delay.label}</span>
      <div mix={area.mix.root()}>
        <div mix={area.mix.viewport()}>
          <div mix={area.mix.content()}>
            <ul>
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
        <div mix={area.mix.scrollbar(bar)}>
          <div mix={area.mix.thumb(bar)} />
        </div>
      </div>
    </div>
  )
}

function Example() {
  return () => (
    <div data-slot="grid">
      {delays.map((delay) => (
        <Area key={delay.value} delay={delay} />
      ))}
    </div>
  )
}

export { Example }
