import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle, { defaultLayout: [25, 35, 40] })

  return () => (
    <div mix={layout.mix.root()}>
      <div mix={layout.mix.panel({ id: "folders", minSize: 15 })}>
        <h3>Mail</h3>
        <ul>
          <li>Inbox</li>
          <li>Drafts</li>
          <li>Sent</li>
        </ul>
      </div>
      <div aria-label="Resize folders" mix={layout.mix.handle()} />
      <div mix={layout.mix.panel({ id: "inbox", minSize: 15 })}>
        <h3>Inbox</h3>
        <ul>
          <li>Hollis Grant</li>
          <li>Inès Moreau</li>
          <li>Kofi Mensah</li>
        </ul>
      </div>
      <div aria-label="Resize inbox" mix={layout.mix.handle()} />
      <div mix={layout.mix.panel({ id: "message", minSize: 15 })}>
        <h3>Quarterly report</h3>
        <span data-slot="hint">From Hollis Grant</span>
      </div>
    </div>
  )
}

export { Example }
