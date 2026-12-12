import type { Handle } from "@remix-run/component"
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
  const bar = { id: "vertical", orientation: "vertical" } as const
  return () => (
    <div data-slot="stack">
      <code>type="{handle.props.type}"</code>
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
      {types.map((type) => (
        <Area key={type} type={type} />
      ))}
    </div>
  )
}

export { Example }
