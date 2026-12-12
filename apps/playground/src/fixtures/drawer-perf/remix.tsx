import { createRoot, type Handle } from "@remix-run/component"
import { createDrawer } from "@ui-sdk/remix/drawer"
import { perfSize, perfItems } from "tests/fixtures/perf.ts"
import { drawerOptions } from "tests/fixtures/drawer.ts"

const items = perfItems(perfSize())

function Fixture(handle: Handle) {
  const drawer = createDrawer(handle, {
    ...drawerOptions(),
    onPresent: () => handle.update(),
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={drawer.mix.trigger()}>Open</button>
      {drawer.backdrop.present && (
        <div class="drawer-backdrop" mix={drawer.mix.backdrop()} />
      )}
      {drawer.content.present && (
        <div mix={drawer.mix.viewport()}>
          <div class="drawer" mix={drawer.mix.content()}>
            <h2 class="title" mix={drawer.mix.title()}>
              Drawer
            </h2>
            {items.map((item) => (
              <p key={item.value}>{item.label}</p>
            ))}
            <button mix={drawer.mix.close()}>Close</button>
          </div>
        </div>
      )}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
