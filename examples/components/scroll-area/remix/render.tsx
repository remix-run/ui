import type { Handle } from "@remix-run/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const tags = Array.from(
  { length: 50 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

function Example(handle: Handle) {
  const area = createScrollArea(handle, { onChange: () => handle.update() })
  const vertical = { id: "vertical", orientation: "vertical" } as const
  return () => (
    <section mix={area.mix.root()}>
      <article aria-label="Releases" mix={area.mix.viewport()}>
        <div mix={area.mix.content()}>
          <ul>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </article>
      <p data-slot="hint" aria-hidden="true">
        {area.root.atStart
          ? "Scroll for older releases"
          : "More releases below"}
      </p>
      <div mix={area.mix.scrollbar(vertical)}>
        <div mix={area.mix.thumb(vertical)} />
      </div>
    </section>
  )
}

export { Example }
