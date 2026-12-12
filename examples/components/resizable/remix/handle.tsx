import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle)

  return () => (
    <div mix={layout.mix.root()}>
      <div
        mix={layout.mix.panel({ id: "channels", defaultSize: 35, minSize: 20 })}
      >
        <h3>Channels</h3>
        <ul>
          <li>general</li>
          <li>design</li>
          <li>releases</li>
        </ul>
      </div>
      <div aria-label="Resize channels" mix={layout.mix.handle()}>
        <div />
      </div>
      <div mix={layout.mix.panel({ id: "chat", defaultSize: 65, minSize: 20 })}>
        <h3>general</h3>
        <span data-slot="hint">Kofi Mensah: The release notes are ready.</span>
      </div>
    </div>
  )
}

export { Example }
