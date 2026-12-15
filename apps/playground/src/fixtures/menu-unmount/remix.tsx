import { createRoot, type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"

function Fixture(handle: Handle) {
  let open = false

  const menuOpts = () => ({
    open,
    onOpenChange: (next: boolean) => {
      open = next
      handle.update()
    },
  })
  const menu = createMenu(handle, menuOpts())

  return () => {
    menu.setOptions(menuOpts())
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={menu.trigger()}>Actions</button>
        {open ? (
          <div class="popup fill-in" mix={menu.content()}>
            <div class="item" mix={menu.item("rename")}>
              Rename
            </div>
            <div class="item" mix={menu.item("delete")}>
              Delete
            </div>
          </div>
        ) : null}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
