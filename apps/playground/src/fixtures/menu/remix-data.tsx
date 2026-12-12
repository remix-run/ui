import { createRoot, on, type Handle } from "@remix-run/component"
import { createMenu, createMenuController } from "@ui-sdk/remix/menu"
import { menuOptions } from "tests/fixtures/page.ts"
import { menuData } from "./data"
import { MenuDataContent } from "./remix-data-content"

const controller = createMenuController()

function Fixture(handle: Handle) {
  let action = ""
  const menu = createMenu(handle, {
    ...menuOptions(),
    items: menuData,
    controller,
    onChange: () => handle.update(),
    onAction(value) {
      action = value
      handle.update()
    },
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={menu.mix.trigger()}>File</button>
      <MenuDataContent menu={menu} items={menuData} />
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <button
        mix={on("click", () => {
          void controller.open({ focus: "first" })
        })}
      >
        Open with controller
      </button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
