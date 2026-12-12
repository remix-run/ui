import type { Handle } from "@remix-run/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const tags = Array.from({ length: 40 }, (_, index) => `وسم ${index + 1}`)

function Example(handle: Handle) {
  const area = createScrollArea(handle)
  const vertical = { id: "vertical", orientation: "vertical" } as const
  return () => (
    <div dir="rtl">
      <div mix={area.mix.root()}>
        <div mix={area.mix.viewport()}>
          <div mix={area.mix.content()}>
            <h4>الوسوم</h4>
            {tags.map((tag) => (
              <div key={tag}>{tag}</div>
            ))}
          </div>
        </div>
        <div mix={area.mix.scrollbar(vertical)}>
          <div mix={area.mix.thumb(vertical)} />
        </div>
      </div>
    </div>
  )
}

export { Example }
