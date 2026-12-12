import { createRoot, type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"

function Fixture(handle: Handle) {
  let open = false
  let syncing = false

  const menuOpts = () => ({
    open,
    onOpenChange: (next: boolean) => {
      open = next
      handle.update()
    },
    onPresent: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })
  const menu = createMenu(handle, menuOpts())

  return () => {
    syncing = true
    try {
      menu.instance.setOptions({ ...menuOpts(), id: menu.instance.id })
    } finally {
      syncing = false
    }

    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={menu.mix.trigger()}>Actions</button>
        {open ? (
          <div class="popup fill-in" mix={menu.mix.content()}>
            <div class="item" mix={menu.mix.item("rename")}>
              Rename
            </div>
            <div class="item" mix={menu.mix.item("delete")}>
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
