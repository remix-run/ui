import { createRoot, type Handle } from "remix/component"
import { createDrawer } from "@ui-sdk/remix/drawer"
import { perfSize, perfItems } from "tests/fixtures/perf.ts"
import { drawerOptions } from "tests/fixtures/drawer.ts"

const items = perfItems(perfSize())

function Fixture(handle: Handle) {
  const drawer = createDrawer(handle, drawerOptions())
  return () => {
    const drawerBackdrop = drawer.backdrop()
    const drawerContent = drawer.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={drawer.trigger()}>Open</button>
        {drawerBackdrop.present && (
          <div class="drawer-backdrop" mix={drawerBackdrop} />
        )}
        {drawerContent.present && (
          <div mix={drawer.viewport()}>
            <div class="drawer" mix={drawerContent}>
              <h2 class="title" mix={drawer.title()}>
                Drawer
              </h2>
              {items.map((item) => (
                <p key={item.value}>{item.label}</p>
              ))}
              <button mix={drawer.close()}>Close</button>
            </div>
          </div>
        )}
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
