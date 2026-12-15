import { createRoot, on, type Handle } from "remix/component"
import { createToolbar } from "@ui-sdk/remix/toolbar"

const renders: Record<string, number> = {}

function Tool(
  handle: Handle<{
    toolbar: ReturnType<typeof createToolbar>
    name: string
    action: () => void
    element?: "span"
  }>
) {
  return () => {
    const { toolbar, name, action, element: Element = "button" } = handle.props
    renders[name] = (renders[name] ?? 0) + 1
    return (
      <Element mix={[toolbar.button(), on("click", action)]}>{name}</Element>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const toolbar = createToolbar({ id: handle.id, signal: handle.signal })
  const oldDocs = toolbar.button({ disabled: true })
  const setAction = (next: string) => {
    action = next
    handle.update()
  }
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="toolbar" aria-label="Tools" mix={toolbar.root()}>
        <Tool
          toolbar={toolbar}
          name="Span tool"
          action={() => setAction("span")}
          element="span"
        />
        <Tool toolbar={toolbar} name="Cut" action={() => setAction("cut")} />
        <Tool toolbar={toolbar} name="Copy" action={() => setAction("copy")} />
        <hr class="rule" mix={toolbar.separator()} />
        <a
          href="#old"
          class={oldDocs.state.disabled ? "is-disabled" : "is-enabled"}
          mix={oldDocs}
        >
          Old docs
        </a>
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  Object.assign(window, { __renders: renders })
  createRoot(root).render(<Fixture />)
}

export { mount }
