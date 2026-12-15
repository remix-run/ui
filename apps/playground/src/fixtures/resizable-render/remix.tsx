import { createRoot, type Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"

const counts = { renders: 0 }
const filesPanel = {
  id: "files",
  defaultSize: 30,
  collapsible: true,
  minSize: 10,
}
const editorPanel = { id: "editor" }
const divider = { id: "resize-files" }

type Editor = ReturnType<typeof createResizable>

function EditorPanel(handle: Handle<{ editor: Editor }>) {
  const panel = handle.props.editor.panel(editorPanel)
  panel.subscribe(handle)

  return () => (
    <div class="resizable-panel" role="group" aria-label="Editor" mix={panel}>
      <span class="panel-size">{Math.round(panel.state.size)}</span>
    </div>
  )
}

function FilesPanel(handle: Handle<{ editor: Editor }>) {
  const panel = handle.props.editor.panel(filesPanel)
  panel.subscribe(handle, "collapsed")

  return () => {
    counts.renders++
    return (
      <div class="resizable-panel" role="group" aria-label="Files" mix={panel}>
        <span class="panel-state">
          {panel.state.collapsed ? "Collapsed" : "Open"}
        </span>
      </div>
    )
  }
}

function Divider(handle: Handle<{ editor: Editor }>) {
  const part = handle.props.editor.handle(divider)
  part.subscribe(handle)

  return () => (
    <span
      class={`resizable-handle ${part.state.dragging ? "is-dragging" : "is-idle"}`}
      aria-label="Resize files"
      mix={part}
    />
  )
}

function Fixture(handle: Handle) {
  let action = ""
  const editor = createResizable(
    { id: handle.id, signal: handle.signal },
    {
      onLayoutCommit(layout) {
        action = `layout:${layout.map(Math.round)}`
        handle.update()
      },
    }
  )
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="resizable" mix={editor.root()}>
        <FilesPanel editor={editor} />
        <Divider editor={editor} />
        <EditorPanel editor={editor} />
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  Object.assign(window, { panelRenders: counts })
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
