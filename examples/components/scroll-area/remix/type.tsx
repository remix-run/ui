import type { Handle } from "remix/component"
import {
  createScrollArea,
  type ScrollAreaType,
} from "@ui-sdk/remix/scroll-area"

const types: ScrollAreaType[] = ["hover", "scroll", "auto", "always"]

const tags = Array.from(
  { length: 20 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

function Area(handle: Handle<{ type: ScrollAreaType }>) {
  const area = createScrollArea(handle, { type: handle.props.type })
  const bar = area.scrollbar({ orientation: "vertical" })
  return () => {
    area.setOptions({ type: handle.props.type })
    return (
      <div data-slot="stack">
        <code>type="{handle.props.type}"</code>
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
      {types.map((type) => (
        <Area key={type} type={type} />
      ))}
    </div>
  )
}

export { Example }
