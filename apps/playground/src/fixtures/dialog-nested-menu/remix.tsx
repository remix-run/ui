import { createRoot, type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createMenu } from "@ui-sdk/remix/menu"
import { createPopover } from "@ui-sdk/remix/popover"

function Fixture(handle: Handle) {
  const dialog = createDialog(handle)
  const menu = createMenu(handle)
  const popover = createPopover(handle, {
    modal: true,
  })

  return () => {
    const dialogContent = dialog.content()
    const menuContent = menu.content()
    const popoverContent = popover.content()
    const dialogBackdrop = dialog.backdrop()
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={dialog.trigger()}>Edit profile</button>
        {dialogBackdrop.present ? (
          <div class="dialog-backdrop" mix={dialogBackdrop} />
        ) : null}
        {dialogContent.present ? (
          <div class="dialog" mix={dialogContent}>
            <h2 class="title" mix={dialog.title()}>
              Profile settings
            </h2>
            <button mix={menu.trigger()}>Options</button>
            {menuContent.present ? (
              <div class="menu" mix={menuContent}>
                <div mix={menu.item("rename")}>Rename</div>
                <div mix={menu.item("duplicate")}>Duplicate</div>
              </div>
            ) : null}
            <button mix={popover.trigger()}>Details</button>
            {popoverContent.present ? (
              <div class="popover" mix={popoverContent}>
                <h3 mix={popover.title()}>Profile details</h3>
                <button>Copy</button>
              </div>
            ) : null}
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
