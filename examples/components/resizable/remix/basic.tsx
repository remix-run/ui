import type { Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const files = createResizable(handle)
  const editor = createResizable(handle, { orientation: "vertical" })

  return () => (
    <div mix={files}>
      <div mix={files.panel({ id: "files", defaultSize: 35, minSize: 20 })}>
        <h3>Files</h3>
        <ul>
          <li>page.tsx</li>
          <li>layout.tsx</li>
          <li>globals.css</li>
        </ul>
      </div>
      <div aria-label="Resize files" mix={files.handle()} />
      <div mix={files.panel({ id: "workspace", defaultSize: 65, minSize: 40 })}>
        <div mix={editor}>
          <div
            mix={editor.panel({
              id: "editor",
              defaultSize: 60,
              minSize: 30,
            })}
          >
            <h3>page.tsx</h3>
            <span data-slot="hint">Saved just now</span>
          </div>
          <div aria-label="Resize editor" mix={editor.handle()} />
          <div
            mix={editor.panel({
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
