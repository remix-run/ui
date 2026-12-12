import { createRoot, type Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { perfItems, perfSize } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())

function DialogRow(handle: Handle<{ label: string }>) {
  const dialog = createDialog(handle, { onPresent: () => handle.update() })

  return () => {
    const { label } = handle.props
    return (
      <>
        <button mix={dialog.mix.trigger()}>Delete {label}</button>
        {dialog.open ? (
          <>
            <div class="dialog-backdrop" mix={dialog.mix.backdrop()} />
            <div class="dialog" mix={dialog.mix.content()}>
              <h2 class="title" mix={dialog.mix.title()}>
                Delete {label}?
              </h2>
              <p class="description" mix={dialog.mix.description()}>
                This can't be undone.
              </p>
              <div class="actions">
                <button mix={dialog.mix.close()}>Cancel</button>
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
