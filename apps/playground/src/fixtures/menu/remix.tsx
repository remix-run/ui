import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "remix/component"
import { createMenu, createMenuController } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { menuOptions } from "tests/fixtures/page.ts"

const controller = createMenuController()

const counter = { commits: 0 }

function Fixture(handle: Handle) {
  handle.queueTask(() => {
    Object.assign(window, { __menuCommits: counter })
  })
  let action = ""
  const opts = menuOptions()

  const menu = createMenu(handle, {
    controller,
    ...opts,
    onAction(value) {
      action = value
      handle.update()
    },
  })

  const share = createMenu(handle, {
    parent: menu.api,
  })

  const more = createMenu(handle, {
    parent: share.api,
  })

  return () => {
    const menuContent = menu.content()
    const shareContent = share.content()
    const moreContent = more.content()
    const sort = menu.radioGroup({
      name: "sort",
      defaultValue: "name",
    })
    const view = menu.group({ id: "view" })
    counter.commits++
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={menu.trigger()}>File</button>
        {menuContent.present
          ? (() => {
              const trigger = menu.api.triggerElement()
              const acrossRoots =
                opts.container &&
                trigger &&
                trigger.getRootNode() !== opts.container.getRootNode()
              const content = (
                <div
                  class="popup"
                  aria-label={acrossRoots ? "File" : undefined}
                  mix={menuContent}
                >
                  <div
                    class="item"
                    mix={menu.item("new", { shortcut: "mod+n" })}
                  >
                    New file
                    <span mix={menu.shortcut()}>
                      {formatShortcut("mod+n", menu.state.apple)}
                    </span>
                  </div>
                  <div
                    class="item"
                    mix={menu.item("open", { shortcut: "mod+o" })}
                  >
                    Open…
                    <span mix={menu.shortcut()}>
                      {formatShortcut("mod+o", menu.state.apple)}
                    </span>
                  </div>
                  <div class="item" mix={menu.item("save", { disabled: true })}>
                    Save
                  </div>
                  <div class="separator" mix={menu.separator()} />
                  <div mix={view}>
                    <div class="label" mix={view.label()}>
                      View
                    </div>
                    <div
                      class="item"
                      mix={menu.checkboxItem("sidebar", {
                        defaultChecked: true,
                      })}
                    >
                      Show sidebar
                    </div>
                    <div class="item" mix={menu.checkboxItem("statusbar")}>
                      Show status bar
                    </div>
                  </div>
                  <div class="separator" mix={menu.separator()} />
                  <div mix={sort}>
                    <div class="label" mix={sort.label()}>
                      Sort by
                    </div>
                    <div class="item" mix={sort.radioItem({ value: "name" })}>
                      Name
                    </div>
                    <div class="item" mix={sort.radioItem({ value: "date" })}>
                      Date
                    </div>
                    <div class="item" mix={sort.radioItem({ value: "size" })}>
                      Size
                    </div>
                  </div>
                  <div class="separator" mix={menu.separator()} />
                  <div class="item" mix={share.trigger()}>
                    Share
                  </div>
                  {shareContent.present ? (
                    <div class="popup" mix={shareContent}>
                      <div class="item" mix={share.item("email")}>
                        Email
                      </div>
                      <div class="item" mix={share.item("link")}>
                        Copy link
                      </div>
                      <div class="item" mix={more.trigger()}>
                        More
                      </div>
                      {moreContent.present ? (
                        <div class="popup" mix={moreContent}>
                          <div class="item" mix={more.item("embed")}>
                            Embed
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                  <div class="item" mix={menu.item("delete")}>
                    Delete
                  </div>
                </div>
              )
              const menuViewport = menu.viewport()
              return placePopup(
                opts.container,
                menuViewport.present ? (
                  <div key="viewport" mix={menuViewport}>
                    {content}
                  </div>
                ) : (
                  content
                )
              )
            })()
          : null}
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <button
          mix={on("click", async () => {
            await controller.open({ focus: "first" })
          })}
        >
          Open with controller
        </button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
