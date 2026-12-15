import type { Handle } from "remix/component"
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
  const bar = area.scrollbar({ orientation: "vertical" })
  return () => {
    area.setOptions({
      type: "scroll",
      scrollHideDelay: handle.props.delay.value,
    })
    return (
      <div data-slot="stack">
        <span data-slot="hint">{handle.props.delay.label}</span>
        <div mix={area}>
          <div mix={area.viewport()}>
            <div mix={area.content()}>
              <ul>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </div>
          <div mix={bar}>
            <div mix={bar.thumb()} />
          </div>
        </div>
      </div>
    )
  }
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
