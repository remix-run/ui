import type { Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle, { autoSaveId: "docs-persistence" })

  return () => (
    <div mix={layout}>
      <div
        mix={layout.panel({
          id: "docs-sidebar",
          defaultSize: 30,
          minSize: 20,
        })}
      >
        <h3>Outline</h3>
        <ul>
          <li>Introduction</li>
          <li>Installation</li>
          <li>Usage</li>
        </ul>
      </div>
      <div aria-label="Resize outline" mix={layout.handle()}>
        <div />
      </div>
      <div mix={layout.panel({ id: "docs-content", minSize: 30 })}>
        <h3>Introduction</h3>
        <span data-slot="hint">Last edited by Wren Takahashi</span>
      </div>
    </div>
  )
}

export { Example }
