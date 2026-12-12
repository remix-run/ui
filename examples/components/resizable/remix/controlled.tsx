import { on, type Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"
import { useLog } from "../../../shared/remix/log"

const format = (layout: number[]) => layout.map(Math.round).join(" / ")

function Example(handle: Handle) {
  const log = useLog(handle)
  let sizes = [30, 70]
  const options = () => ({
    layout: sizes,
    onLayoutChange(next: number[], details: { reason: string }) {
      if (format(next) !== format(sizes)) {
        log(`${format(next)} (${details.reason})`)
      }
      setSizes(next)
    },
  })
  const layout = createResizable(handle, options())
  function setSizes(next: number[]) {
    sizes = next
    layout.instance.setOptions({ ...options(), id: layout.instance.id })
  }

  return () => (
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
      <div mix={layout.mix.root()}>
        <div mix={layout.mix.panel({ id: "files", minSize: 20 })}>
          <h3>Files</h3>
          <ul>
            <li>page.tsx</li>
            <li>layout.tsx</li>
            <li>globals.css</li>
          </ul>
        </div>
        <div aria-label="Resize files" mix={layout.mix.handle()} />
        <div mix={layout.mix.panel({ id: "editor", minSize: 20 })}>
          <h3>page.tsx</h3>
          <span data-slot="hint">Saved just now</span>
        </div>
      </div>
    </div>
  )
}

export { Example }
