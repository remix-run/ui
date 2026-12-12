import { createRoot, type Handle } from "@remix-run/component"
import { createCollapsible } from "@ui-sdk/remix/collapsible"

function Fixture(handle: Handle) {
  let action = ""
  const files = createCollapsible(handle, {
    onChange: () => handle.update(),
    onOpenChange(open) {
      action = open ? "open" : "closed"
    },
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div
        class={`collapsible ${files.root.open ? "is-open" : "is-closed"}`}
        mix={files.mix.root()}
      >
        <div class="collapsible-trigger" mix={files.mix.trigger()}>
          Files<span aria-hidden="true"> {files.trigger.open ? "−" : "+"}</span>
        </div>
        {files.panel.present ? (
          <section class="collapsible-panel" mix={files.mix.panel()}>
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
