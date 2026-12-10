import { createRoot } from "@remix-run/component"
import * as dialog from "../src/dialog.ts"
import { perfItems, perfSize } from "tests/fixtures/perf.ts"

const items = perfItems(perfSize())

function Fixture() {
  return () => (
    <div class="fixture" style={{ flexWrap: "wrap" }}>
      <button>Before</button>
      {items.map((item) => (
        <dialog.Context key={item.value}>
          <button mix={dialog.trigger()}>Delete {item.label}</button>
          <dialog.Present slot="backdrop">
            <div class="dialog-backdrop" mix={dialog.backdrop()} />
          </dialog.Present>
          <dialog.Present slot="content">
            <div class="dialog" mix={dialog.content()}>
              <h2 class="title" mix={dialog.title()}>
                Delete {item.label}?
              </h2>
              <p class="description" mix={dialog.description()}>
                This can't be undone.
              </p>
              <div class="actions">
                <button mix={dialog.close()}>Cancel</button>
                <button>Delete</button>
              </div>
            </div>
          </dialog.Present>
        </dialog.Context>
      ))}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
