import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const layout = createResizable(handle, {
    onLayoutCommit: (layout, details) =>
      log(`Saved ${layout.map(Math.round).join(" / ")} (${details.reason})`),
  })

  return () => (
    <div mix={layout.mix.root()}>
      <div
        mix={layout.mix.panel({ id: "files", defaultSize: 40, minSize: 20 })}
      >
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
  )
}

export { Example }
