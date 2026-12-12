import { createRoot, on, type Handle } from "@remix-run/component"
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
  const options = () => ({
    items,
    itemShortcuts: shortcuts,
    onAction(value: string) {
      action = value
      handle.update()
    },
  })
  const menu = createMenu(handle, {
    ...options(),
    onPresent: () => handle.update(),
  })
  const dialog = createDialog(handle, { onPresent: () => handle.update() })

  function updateMenu() {
    items = casesData({ align, journal })
    menu.instance.setOptions({ ...options(), id: menu.instance.id })
    handle.update()
  }

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button mix={menu.mix.trigger()}>Edit</button>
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
      <button mix={dialog.mix.trigger()}>Open dialog</button>
      {dialog.content.present && (
        <div class="dialog" mix={dialog.mix.content()}>
          <h2 class="title" mix={dialog.mix.title()}>
            Settings
          </h2>
          <button mix={dialog.mix.close()}>Close</button>
        </div>
      )}
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
