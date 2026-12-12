import type { Handle } from "@remix-run/component"
import { usePart } from "@ui-sdk/remix/primitive"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle)
  const files = usePart(
    handle,
    layout,
    "panel",
    { id: "files", defaultSize: 35, minSize: 20, collapsible: true },
    (state) =>
      state.collapsed ? "Collapsed" : `${Math.round(state.size || 35)}%`
  )
  const editor = usePart(
    handle,
    layout,
    "panel",
    { id: "editor", minSize: 30 },
    (state) => `${Math.round(state.size || 65)}%`
  )

  return () => (
    <div mix={layout.mix.root()}>
      <div mix={files.mix}>
        <h3>Files</h3>
        <span data-slot="hint">{files.value}</span>
      </div>
      <div aria-label="Resize files" mix={layout.mix.handle()} />
      <div mix={editor.mix}>
        <h3>Editor</h3>
        <span data-slot="hint">{editor.value}</span>
      </div>
    </div>
  )
}

export { Example }
