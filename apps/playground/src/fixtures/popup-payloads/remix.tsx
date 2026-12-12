import { createRoot, on, type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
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

  return () => (
    <div class="fixture">
      <button>Before</button>

      {fixture.menu.triggers.map((label) => (
        <button
          key={label}
          mix={menu.mix.trigger({ payload: payloadOf(label) })}
        >
          {label}
        </button>
      ))}
      {menu.open ? (
        <div class="popup" mix={menu.mix.content()}>
          <div mix={menu.mix.group({ id: "payload" })}>
            <div mix={menu.mix.groupLabel({ id: "payload", group: "payload" })}>
              {contentFor(menu.content.payload)}
            </div>
            <div class="item" mix={menu.mix.item("open")}>
              {fixture.menu.item}
            </div>
          </div>
        </div>
      ) : null}

      {fixture.popover.triggers.map((label) => (
        <button
          key={label}
          mix={popover.mix.trigger({ payload: payloadOf(label) })}
        >
          {label}
        </button>
      ))}
      {popover.open ? (
        <div class="popup" mix={popover.mix.content()}>
          {contentFor(popover.content.payload)}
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
          mix={dialog.mix.trigger({ payload: payloadOf(label) })}
        >
          {label}
        </button>
      ))}
      {dialog.open ? (
        <div class="dialog" mix={dialog.mix.content()}>
          {contentFor(dialog.content.payload)}
        </div>
      ) : null}

      {fixture.drawer.triggers.map((label) => (
        <button
          key={label}
          mix={drawer.mix.trigger({ payload: payloadOf(label) })}
        >
          {label}
        </button>
      ))}
      {drawer.content.present
        ? placePopup(
            container,
            <div mix={drawer.mix.viewport()}>
              <div class="drawer" mix={drawer.mix.content()}>
                {contentFor(drawer.content.payload)}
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
