import { createRoot, type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { perfItems, perfSize } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())

function DialogRow(handle: Handle<{ label: string }>) {
  const dialog = createDialog(handle)

  return () => {
    const dialogContent = dialog.content()
    const { label } = handle.props
    return (
      <>
        <button mix={dialog.trigger()}>Delete {label}</button>
        {dialogContent.present ? (
          <>
            <div class="dialog-backdrop" mix={dialog.backdrop()} />
            <div class="dialog" mix={dialogContent}>
              <h2 class="title" mix={dialog.title()}>
                Delete {label}?
              </h2>
              <p class="description" mix={dialog.description()}>
                This can't be undone.
              </p>
              <div class="actions">
                <button mix={dialog.close()}>Cancel</button>
                <button>Delete</button>
              </div>
            </div>
          </>
        ) : null}
      </>
    )
  }
}

function Fixture() {
  return () => (
    <div class="fixture" style={{ flexWrap: "wrap" }}>
      <button>Before</button>
      {items.map((item) => (
        <DialogRow key={item.value} label={item.label} />
      ))}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
