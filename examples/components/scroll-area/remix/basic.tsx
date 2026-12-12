import type { Handle } from "@remix-run/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const tags = Array.from(
  { length: 50 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

function Example(handle: Handle) {
  const area = createScrollArea(handle)
  const vertical = { id: "vertical", orientation: "vertical" as const }
  return () => (
    <div mix={area.mix.root()}>
      <div role="region" aria-label="Tags" mix={area.mix.viewport()}>
        <div mix={area.mix.content()}>
          <h3>Tags</h3>
          <ul>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
      <div mix={area.mix.scrollbar(vertical)}>
        <div mix={area.mix.thumb(vertical)} />
      </div>
    </div>
  )
}

export { Example }
