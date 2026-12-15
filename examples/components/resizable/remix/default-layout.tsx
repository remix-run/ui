import type { Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle, { defaultLayout: [25, 35, 40] })

  return () => (
    <div mix={layout}>
      <div mix={layout.panel({ id: "folders", minSize: 15 })}>
        <h3>Mail</h3>
        <ul>
          <li>Inbox</li>
          <li>Drafts</li>
          <li>Sent</li>
        </ul>
      </div>
      <div aria-label="Resize folders" mix={layout.handle()} />
      <div mix={layout.panel({ id: "inbox", minSize: 15 })}>
        <h3>Inbox</h3>
        <ul>
          <li>Hollis Grant</li>
          <li>Inès Moreau</li>
          <li>Kofi Mensah</li>
        </ul>
      </div>
      <div aria-label="Resize inbox" mix={layout.handle()} />
      <div mix={layout.panel({ id: "message", minSize: 15 })}>
        <h3>Quarterly report</h3>
        <span data-slot="hint">From Hollis Grant</span>
      </div>
    </div>
  )
}

export { Example }
