import { on, type Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"
import { getLog } from "../../../shared/remix/log"

const format = (layout: number[]) => layout.map(Math.round).join(" / ")

function Example(handle: Handle) {
  const log = getLog(handle)
  let sizes = [30, 70]

  const layout = createResizable(handle, {
    layout: sizes,
    onLayoutChange(next, details) {
      if (format(next) !== format(sizes)) {
        log(`${format(next)} (${details.reason})`)
      }
      setSizes(next)
    },
  })
  function setSizes(next: number[]) {
    sizes = next
    handle.update()
  }

  return () => {
    layout.setOptions({ layout: sizes })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              setSizes([50, 50])
            })}
          >
            Split Evenly
          </button>
          <button
            type="button"
            mix={on("click", () => {
              setSizes([30, 70])
            })}
          >
            Reset
          </button>
        </div>
        <div mix={layout}>
          <div mix={layout.panel({ id: "files", minSize: 20 })}>
            <h3>Files</h3>
            <ul>
              <li>page.tsx</li>
              <li>layout.tsx</li>
              <li>globals.css</li>
            </ul>
          </div>
          <div aria-label="Resize files" mix={layout.handle()} />
          <div mix={layout.panel({ id: "editor", minSize: 20 })}>
            <h3>page.tsx</h3>
            <span data-slot="hint">Saved just now</span>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
