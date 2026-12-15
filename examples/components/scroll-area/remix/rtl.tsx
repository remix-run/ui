import type { Handle } from "remix/component"
import { createScrollArea } from "@ui-sdk/remix/scroll-area"

const tags = Array.from({ length: 40 }, (_, index) => `وسم ${index + 1}`)

function Example(handle: Handle) {
  const area = createScrollArea(handle)
  const vertical = area.scrollbar({ orientation: "vertical" })
  return () => (
    <div dir="rtl">
      <div mix={area}>
        <div mix={area.viewport()}>
          <div mix={area.content()}>
            <h4>الوسوم</h4>
            {tags.map((tag) => (
              <div key={tag}>{tag}</div>
            ))}
          </div>
        </div>
        <div mix={vertical}>
          <div mix={vertical.thumb()} />
        </div>
      </div>
    </div>
  )
}

export { Example }
