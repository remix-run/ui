import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
    onAction(value) {
      action = value
      handle.update()
    },
  })

  const share = createMenu(handle, {
    parent: menu.api,
    onPresent: () => handle.update(),
  })

  const more = createMenu(handle, {
    parent: share.api,
    onPresent: () => handle.update(),
  })

  return () => {
    counter.commits++
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={menu.mix.trigger()}>File</button>
        {menu.open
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
                  mix={menu.mix.content()}
                >
                  <div
                    class="item"
                    mix={menu.mix.item("new", { shortcut: "mod+n" })}
                  >
                    New file
                    <span mix={menu.mix.shortcut()}>
                      {formatShortcut("mod+n", menu.state.apple)}
                    </span>
                  </div>
                  <div
                    class="item"
                    mix={menu.mix.item("open", { shortcut: "mod+o" })}
                  >
                    Open…
                    <span mix={menu.mix.shortcut()}>
                      {formatShortcut("mod+o", menu.state.apple)}
                    </span>
                  </div>
                  <div
                    class="item"
                    mix={menu.mix.item("save", { disabled: true })}
                  >
                    Save
                  </div>
                  <div class="separator" mix={menu.mix.separator()} />
                  <div mix={menu.mix.group({ id: "view" })}>
                    <div
                      class="label"
                      mix={menu.mix.groupLabel({ id: "view", group: "view" })}
                    >
                      View
                    </div>
                    <div
                      class="item"
                      mix={menu.mix.checkboxItem("sidebar", {
                        defaultChecked: true,
                      })}
                    >
                      Show sidebar
                    </div>
                    <div class="item" mix={menu.mix.checkboxItem("statusbar")}>
                      Show status bar
                    </div>
                  </div>
                  <div class="separator" mix={menu.mix.separator()} />
                  <div
                    mix={menu.mix.radioGroup({
                      id: "sort",
                      name: "sort",
                      defaultValue: "name",
                    })}
                  >
                    <div
                      class="label"
                      mix={menu.mix.groupLabel({ id: "sort", group: "sort" })}
                    >
                      Sort by
                    </div>
                    <div
                      class="item"
                      mix={menu.mix.radioItem("name", { group: "sort" })}
                    >
                      Name
                    </div>
                    <div
                      class="item"
                      mix={menu.mix.radioItem("date", { group: "sort" })}
                    >
                      Date
                    </div>
                    <div
                      class="item"
                      mix={menu.mix.radioItem("size", { group: "sort" })}
                    >
                      Size
                    </div>
                  </div>
                  <div class="separator" mix={menu.mix.separator()} />
                  <div class="item" mix={share.mix.trigger()}>
                    Share
                  </div>
                  {share.open ? (
                    <div class="popup" mix={share.mix.content()}>
                      <div class="item" mix={share.mix.item("email")}>
                        Email
                      </div>
                      <div class="item" mix={share.mix.item("link")}>
                        Copy link
                      </div>
                      <div class="item" mix={more.mix.trigger()}>
                        More
                      </div>
                      {more.open ? (
                        <div class="popup" mix={more.mix.content()}>
                          <div class="item" mix={more.mix.item("embed")}>
                            Embed
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                  <div class="item" mix={menu.mix.item("delete")}>
                    Delete
                  </div>
                </div>
              )
              return placePopup(
                opts.container,
                menu.viewport.present ? (
                  <div key="viewport" mix={menu.mix.viewport()}>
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
