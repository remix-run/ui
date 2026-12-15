import type { Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle)

  return () => {
    const files = layout.panel({
      id: "files",
      defaultSize: 35,
      minSize: 20,
      collapsible: true,
    })
    const editor = layout.panel({ id: "editor", minSize: 30 })
    return (
      <div mix={layout}>
        <div mix={files}>
          <h3>Files</h3>
          <span data-slot="hint">
            {files.state.collapsed
              ? "Collapsed"
              : `${Math.round(files.state.size || 35)}%`}
          </span>
        </div>
        <div aria-label="Resize files" mix={layout.handle()} />
        <div mix={editor}>
          <h3>Editor</h3>
          <span data-slot="hint">{Math.round(editor.state.size || 65)}%</span>
        </div>
      </div>
    )
  }
}

export { Example }
