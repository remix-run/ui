import { createRoot, on, type Handle } from "@remix-run/component"
import * as menu from "../src/menu.ts"
import { exposeLayers } from "tests/fixtures/perf.ts"

exposeLayers()

function Fixture(handle: Handle) {
  let mounted = true

  return () => (
    <div class="fixture">
      <button
        id="toggle-mount"
        mix={on("click", () => {
          mounted = !mounted
          handle.update()
        })}
      >
        Toggle
      </button>
      {mounted ? (
        <menu.Context>
          <button mix={menu.trigger()}>File</button>
          <menu.Present slot="content">
            <div class="popup" mix={menu.content()}>
              <div mix={menu.item({ value: "new" })}>New</div>
              <div mix={menu.item({ value: "open" })}>Open</div>
              <div mix={menu.item({ value: "save" })}>Save</div>
            </div>
          </menu.Present>
        </menu.Context>
      ) : null}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
