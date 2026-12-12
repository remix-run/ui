import { createRoot, type Handle } from "@remix-run/component"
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

function PanelSize(handle: Handle<{ editor: Editor }>) {
  const { editor } = handle.props
  let size = Math.round(editor.panel(editorPanel).size)
  const stop = editor.instance.subscribe(() => {
    const next = Math.round(editor.panel(editorPanel).size)
    if (next !== size) {
      size = next
      handle.update()
    }
  })
  handle.signal.addEventListener("abort", stop, { once: true })
  return () => <span class="panel-size">{size}</span>
}

function FilesState(handle: Handle<{ collapsed: boolean }>) {
  return () => {
    counts.renders++
    return (
      <span class="panel-state">
        {handle.props.collapsed ? "Collapsed" : "Open"}
      </span>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const editor = createResizable(handle, {
    onLayoutCommit(layout) {
      action = `layout:${layout.map(Math.round)}`
      handle.update()
    },
  })
  let dragging = editor.handle(divider).dragging
  let collapsed = editor.panel(filesPanel).collapsed
  const stop = editor.instance.subscribe(() => {
    const nextDragging = editor.handle(divider).dragging
    const nextCollapsed = editor.panel(filesPanel).collapsed
    if (dragging !== nextDragging || collapsed !== nextCollapsed) {
      dragging = nextDragging
      collapsed = nextCollapsed
      handle.update()
    }
  })
  handle.signal.addEventListener("abort", stop, { once: true })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="resizable" mix={editor.mix.root()}>
        <div
          class="resizable-panel"
          role="group"
          aria-label="Files"
          mix={editor.mix.panel(filesPanel)}
        >
          <FilesState collapsed={collapsed} />
        </div>
        <span
          class={`resizable-handle ${dragging ? "is-dragging" : "is-idle"}`}
          aria-label="Resize files"
          mix={editor.mix.handle(divider)}
        />
        <div
          class="resizable-panel"
          role="group"
          aria-label="Editor"
          mix={editor.mix.panel(editorPanel)}
        >
          <PanelSize editor={editor} />
        </div>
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
