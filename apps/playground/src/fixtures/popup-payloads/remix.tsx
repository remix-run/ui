import { createRoot, on, type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createDrawer } from "@ui-sdk/remix/drawer"
import { createMenu } from "@ui-sdk/remix/menu"
import { createPopover, createPopoverController } from "@ui-sdk/remix/popover"
import { drawerOptions } from "tests/fixtures/drawer.ts"
import {
  contentFor,
  describeChange,
  payloadOf,
  popupPayloadsFixture as fixture,
} from "tests/fixtures/popup-payloads.ts"
import { placePopup } from "../remix-popup"

type Details = { event?: Event }

const people = createPopoverController<string>()

function Fixture(handle: Handle) {
  const { container } = drawerOptions()
  let lastOpen = ""
  let lastPayload = ""

  const report = (name: string) => ({
    onOpenChange: (open: boolean, { event }: Details) => {
      if (open) {
        lastOpen = describeChange(name, "open", event)
        handle.update()
      }
    },
    onPayloadChange: (payload: unknown, { event }: Details) => {
      lastPayload = describeChange(name, `payload ${payload}`, event)
      handle.update()
    },
  })

  const menu = createMenu(handle, report("menu"))
  const popover = createPopover(handle, {
    controller: people,
    ...report("popover"),
  })
  const dialog = createDialog(handle, {
    modal: false,
    ...report("dialog"),
  })
  const drawer = createDrawer(handle, {
    modal: false,
    ...report("drawer"),
  })

  return () => {
    const section = menu.group({ id: "payload" })
    const menuContent = menu.content()
    const popoverContent = popover.content()
    const dialogContent = dialog.content()
    const drawerContent = drawer.content()
    return (
      <div class="fixture">
        <button>Before</button>

        {fixture.menu.triggers.map((label) => (
          <button key={label} mix={menu.trigger({ payload: payloadOf(label) })}>
            {label}
          </button>
        ))}
        {menuContent.present ? (
          <div class="popup" mix={menuContent}>
            <div mix={section}>
              <div mix={section.label()}>
                {contentFor(menuContent.state.payload)}
              </div>
              <div class="item" mix={menu.item("open")}>
                {fixture.menu.item}
              </div>
            </div>
          </div>
        ) : null}

        {fixture.popover.triggers.map((label) => (
          <button
            key={label}
            mix={popover.trigger({ payload: payloadOf(label) })}
          >
            {label}
          </button>
        ))}
        {popoverContent.present ? (
          <div class="popup" mix={popoverContent}>
            {contentFor(popoverContent.state.payload)}
            <button
              mix={on("click", () => {
                void people.open({ payload: fixture.popover.show.payload })
              })}
            >
              {fixture.popover.show.label}
            </button>
          </div>
        ) : null}

        {fixture.dialog.triggers.map((label) => (
          <button
            key={label}
            mix={dialog.trigger({ payload: payloadOf(label) })}
          >
            {label}
          </button>
        ))}
        {dialogContent.present ? (
          <div class="dialog" mix={dialogContent}>
            {contentFor(dialogContent.state.payload)}
          </div>
        ) : null}

        {fixture.drawer.triggers.map((label) => (
          <button
            key={label}
            mix={drawer.trigger({ payload: payloadOf(label) })}
          >
            {label}
          </button>
        ))}
        {drawerContent.present
          ? placePopup(
              container,
              <div mix={drawer.viewport()}>
                <div class="drawer" mix={drawerContent}>
                  {contentFor(drawerContent.state.payload)}
                </div>
              </div>
            )
          : null}

        <output role="status" aria-label="Last open">
          {lastOpen}
        </output>
        <output role="status" aria-label="Last payload">
          {lastPayload}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
