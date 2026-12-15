import type { Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle)

  return () => (
    <div mix={layout}>
      <div
        mix={layout.panel({
          id: "navigation",
          defaultSize: "200px",
          minSize: "160px",
          maxSize: "320px",
        })}
      >
        <h3>Docs</h3>
        <ul>
          <li>Getting Started</li>
          <li>Components</li>
          <li>Guides</li>
        </ul>
      </div>
      <div aria-label="Resize navigation" mix={layout.handle()}>
        <div />
      </div>
      <div mix={layout.panel({ id: "content", minSize: 30 })}>
        <h3>Getting Started</h3>
        <span data-slot="hint">Install the packages</span>
      </div>
    </div>
  )
}

export { Example }
