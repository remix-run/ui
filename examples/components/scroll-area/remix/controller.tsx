import { on, type Handle } from "@remix-run/component"
import {
  createScrollArea,
  createScrollAreaController,
} from "@ui-sdk/remix/scroll-area"
import { useLog } from "../../../shared/remix/log"

const tags = Array.from(
  { length: 50 },
  (_, index) => `v1.2.0-beta.${50 - index}`
)

function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createScrollAreaController()
  const area = createScrollArea(handle, { controller })
  const bar = { id: "vertical", orientation: "vertical" } as const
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
      <div mix={area.mix.root()}>
        <div role="region" aria-label="Tags" mix={[area.mix.viewport(), read]}>
          <div mix={area.mix.content()}>
            <h3>Tags</h3>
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

export { Example }
