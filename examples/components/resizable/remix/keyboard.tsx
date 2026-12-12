import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle, { step: 5, largeStep: 25 })

  return () => (
    <div mix={layout.mix.root()}>
      <div
        mix={layout.mix.panel({ id: "original", defaultSize: 50, minSize: 20 })}
      >
        <h3>Original</h3>
        <span data-slot="hint">v1.2.0</span>
      </div>
      <div aria-label="Resize original" mix={layout.mix.handle()} />
      <div
        mix={layout.mix.panel({ id: "preview", defaultSize: 50, minSize: 20 })}
      >
        <h3>Changes</h3>
        <span data-slot="hint">v1.3.0</span>
      </div>
    </div>
  )
}

export { Example }
