import { on, type Handle } from "remix/component"
import {
  createScrollArea,
  createScrollAreaController,
} from "@ui-sdk/remix/scroll-area"
import { getLog } from "../../../shared/remix/log"

const tags = Array.from(
  { length: 50 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createScrollAreaController()
  const area = createScrollArea(handle, { controller })
  const bar = area.scrollbar({ orientation: "vertical" })
  let edge: string | null = "start"
  const read = on<HTMLDivElement, "scroll">("scroll", () => {
    const next = controller.isAtEnd()
      ? "end"
      : controller.isAtStart()
        ? "start"
        : null
    if (next && next !== edge) {
      log(`At the ${next}`)
    }
    edge = next
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            controller.scrollToStart({ behavior: "smooth" })
          })}
        >
          Back to Top
        </button>
        <button
          type="button"
          mix={on("click", () => {
            controller.scrollToEnd({ behavior: "instant" })
          })}
        >
          Jump to the End
        </button>
      </div>
      <div mix={area}>
        <div role="region" aria-label="Tags" mix={[area.viewport(), read]}>
          <div mix={area.content()}>
            <h3>Tags</h3>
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

export { Example }
