import { on, type Handle } from "remix/component"
import {
  createResizable,
  createResizableController,
} from "@ui-sdk/remix/resizable"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const editor = createResizableController()
  const layout = createResizable(handle, { controller: editor })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            editor.collapse("controller-sidebar")
          })}
        >
          Collapse
        </button>
        <button
          type="button"
          mix={on("click", () => {
            editor.expand("controller-sidebar")
          })}
        >
          Expand
        </button>
        <button
          type="button"
          mix={on("click", () => {
            editor.resize("controller-sidebar", "240px")
          })}
        >
          240px
        </button>
        <button
          type="button"
          mix={on("click", () => {
            log(
              `Layout ${editor.getLayout().map(Math.round).join(" / ")}${editor.isCollapsed("controller-sidebar") ? ", collapsed" : ""}`
            )
          })}
        >
          Read
        </button>
      </div>
      <div mix={layout}>
        <div
          mix={layout.panel({
            id: "controller-sidebar",
            defaultSize: 30,
            minSize: 20,
            collapsible: true,
          })}
        >
          <h3>Files</h3>
          <ul>
            <li>page.tsx</li>
            <li>layout.tsx</li>
            <li>globals.css</li>
          </ul>
        </div>
        <div aria-label="Resize files" mix={layout.handle()} />
        <div mix={layout.panel({ id: "editor", minSize: 30 })}>
          <h3>page.tsx</h3>
          <span data-slot="hint">Saved just now</span>
        </div>
      </div>
    </div>
  )
}

export { Example }
