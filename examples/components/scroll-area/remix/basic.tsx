import type { Handle } from "remix/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const tags = Array.from(
  { length: 50 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

function Example(handle: Handle) {
  const area = createScrollArea(handle)
  const vertical = area.scrollbar({ orientation: "vertical" })
  return () => (
    <div mix={area}>
      <div role="region" aria-label="Tags" mix={area.viewport()}>
        <div mix={area.content()}>
          <h3>Tags</h3>
          <ul>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
      <div mix={vertical}>
        <div mix={vertical.thumb()} />
      </div>
    </div>
  )
}

export { Example }
