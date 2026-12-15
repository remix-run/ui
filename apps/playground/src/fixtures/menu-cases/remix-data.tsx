import { createRoot, on, type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createMenu } from "@ui-sdk/remix/menu"
import { MenuDataContent } from "../menu/remix-data-content"
import { casesData } from "./data"

function Fixture(handle: Handle) {
  let action = ""
  let align = "left"
  let journal = false
  let shortcuts = true
  let items = casesData({ align, journal })
  const menu = createMenu(handle, {
    items,
    itemShortcuts: shortcuts,
    onAction(value) {
      action = value
      handle.update()
    },
  })
  const dialog = createDialog(handle)

  function updateMenu() {
    items = casesData({ align, journal })

    handle.update()
  }

  return () => {
    menu.setOptions({ items, itemShortcuts: shortcuts })
    const dialogContent = dialog.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={menu.trigger()}>Edit</button>
        <MenuDataContent menu={menu} items={items} />
        <button
          mix={on("click", () => {
            align = "right"
            updateMenu()
          })}
        >
          Align right
        </button>
        <button
          mix={on("click", () => {
            journal = true
            updateMenu()
          })}
        >
          Add journal
        </button>
        <button
          mix={on("click", () => {
            shortcuts = false
            updateMenu()
          })}
        >
          Turn off shortcuts
        </button>
        <button>After</button>
        <input aria-label="Notes" />
        <button mix={dialog.trigger()}>Open dialog</button>
        {dialogContent.present && (
          <div class="dialog" mix={dialogContent}>
            <h2 class="title" mix={dialog.title()}>
              Settings
            </h2>
            <button mix={dialog.close()}>Close</button>
          </div>
        )}
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
