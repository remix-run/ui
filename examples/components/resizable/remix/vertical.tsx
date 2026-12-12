import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle, { orientation: "vertical" })

  return () => (
    <div mix={layout.mix.root()}>
      <div
        mix={layout.mix.panel({ id: "inbox", defaultSize: 45, minSize: 25 })}
      >
        <h3>Inbox</h3>
        <span data-slot="hint">3 unread messages</span>
      </div>
      <div aria-label="Resize inbox" mix={layout.mix.handle()} />
      <div
        mix={layout.mix.panel({ id: "message", defaultSize: 55, minSize: 25 })}
      >
        <h3>Quarterly report</h3>
        <span data-slot="hint">From Hollis Grant</span>
      </div>
    </div>
  )
}

export { Example }
