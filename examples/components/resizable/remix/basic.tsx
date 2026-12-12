import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const files = createResizable(handle)
  const editor = createResizable(handle, { orientation: "vertical" })

  return () => (
    <div mix={files.mix.root()}>
      <div mix={files.mix.panel({ id: "files", defaultSize: 35, minSize: 20 })}>
        <h3>Files</h3>
        <ul>
          <li>page.tsx</li>
          <li>layout.tsx</li>
          <li>globals.css</li>
        </ul>
      </div>
      <div aria-label="Resize files" mix={files.mix.handle()} />
      <div
        mix={files.mix.panel({ id: "workspace", defaultSize: 65, minSize: 40 })}
      >
        <div mix={editor.mix.root()}>
          <div
            mix={editor.mix.panel({
              id: "editor",
              defaultSize: 60,
              minSize: 30,
            })}
          >
            <h3>page.tsx</h3>
            <span data-slot="hint">Saved just now</span>
          </div>
          <div aria-label="Resize editor" mix={editor.mix.handle()} />
          <div
            mix={editor.mix.panel({
              id: "terminal",
              defaultSize: 40,
              minSize: 30,
            })}
          >
            <h3>Terminal</h3>
            <span data-slot="hint">Ready on port 3000</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
