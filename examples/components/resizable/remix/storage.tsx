import type { Handle } from "@remix-run/component"
import { createResizable, type ResizableStorage } from "@ui-sdk/remix/resizable"

const session: ResizableStorage = {
  getItem: (key) => sessionStorage.getItem(key),
  setItem: (key, value) => sessionStorage.setItem(key, value),
}

function Example(handle: Handle) {
  const layout = createResizable(handle, {
    autoSaveId: "docs-storage",
    storage: session,
  })

  return () => (
    <div mix={layout.mix.root()}>
      <div
        mix={layout.mix.panel({
          id: "session-chats",
          defaultSize: 35,
          minSize: 20,
        })}
      >
        <h3>Messages</h3>
        <ul>
          <li>Inès Moreau</li>
          <li>Kofi Mensah</li>
          <li>Wren Takahashi</li>
        </ul>
      </div>
      <div aria-label="Resize messages" mix={layout.mix.handle()} />
      <div mix={layout.mix.panel({ id: "session-thread", minSize: 20 })}>
        <h3>Inès Moreau</h3>
        <span data-slot="hint">Can we move the review to Friday?</span>
      </div>
    </div>
  )
}

export { Example }
