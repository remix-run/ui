import { createRoot, type Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createMenu } from "@ui-sdk/remix/menu"
import { createPopover } from "@ui-sdk/remix/popover"

function Fixture(handle: Handle) {
  const dialog = createDialog(handle, { onPresent: () => handle.update() })
  const menu = createMenu(handle, { onPresent: () => handle.update() })
  const popover = createPopover(handle, {
    modal: true,
    onPresent: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={dialog.mix.trigger()}>Edit profile</button>
      {dialog.backdrop.present ? (
        <div class="dialog-backdrop" mix={dialog.mix.backdrop()} />
      ) : null}
      {dialog.open ? (
        <div class="dialog" mix={dialog.mix.content()}>
          <h2 class="title" mix={dialog.mix.title()}>
            Profile settings
          </h2>
          <button mix={menu.mix.trigger()}>Options</button>
          {menu.open ? (
            <div class="menu" mix={menu.mix.content()}>
              <div mix={menu.mix.item("rename")}>Rename</div>
              <div mix={menu.mix.item("duplicate")}>Duplicate</div>
            </div>
          ) : null}
          <button mix={popover.mix.trigger()}>Details</button>
          {popover.open ? (
            <div class="popover" mix={popover.mix.content()}>
              <h3 mix={popover.mix.title()}>Profile details</h3>
              <button>Copy</button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
