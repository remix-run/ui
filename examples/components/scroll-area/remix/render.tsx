import type { Handle } from "remix/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const tags = Array.from(
  { length: 50 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

function Example(handle: Handle) {
  const area = createScrollArea(handle)
  const vertical = area.scrollbar({ orientation: "vertical" })
  return () => {
    const root = area.root()
    return (
      <section mix={root}>
        <article aria-label="Releases" mix={area.viewport()}>
          <div mix={area.content()}>
            <ul>
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </article>
        <p data-slot="hint" aria-hidden="true">
          {root.state.atStart
            ? "Scroll for older releases"
            : "More releases below"}
        </p>
        <div mix={vertical}>
          <div mix={vertical.thumb()} />
        </div>
      </section>
    )
  }
}

export { Example }
