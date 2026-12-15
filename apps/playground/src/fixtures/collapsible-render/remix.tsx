import { createRoot, type Handle } from "remix/component"
import { createCollapsible } from "@ui-sdk/remix/collapsible"

function Fixture(handle: Handle) {
  let action = ""
  const files = createCollapsible(handle, {
    onOpenChange(open) {
      action = open ? "open" : "closed"
    },
  })
  return () => {
    const filesRoot = files.root()
    const filesTrigger = files.trigger()
    const filesPanel = files.panel()
    return (
      <div class="fixture">
        <button>Before</button>
        <div
          class={`collapsible ${filesRoot.state.open ? "is-open" : "is-closed"}`}
          mix={filesRoot}
        >
          <div class="collapsible-trigger" mix={filesTrigger}>
            Files
            <span aria-hidden="true">
              {" "}
              {filesTrigger.state.open ? "−" : "+"}
            </span>
          </div>
          {filesPanel.present ? (
            <section class="collapsible-panel" mix={filesPanel}>
              The files panel.
            </section>
          ) : null}
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
