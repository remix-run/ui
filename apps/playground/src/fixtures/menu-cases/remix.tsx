import { createRoot, on, type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"

function Fixture(handle: Handle) {
  let action = ""
  let selections = 0
  let align = "left"
  let open = false
  let syncing = false

  ;(window as unknown as { __closeControlled: () => void }).__closeControlled =
    () => {
      open = false
      handle.update()
    }

  const edit = createMenu(handle, {
    onChange: () => handle.update(),
    onAction: (value) => {
      action = value
      handle.update()
    },
  })

  const share = createMenu(handle, {
    parent: edit.api,
    onPresent: () => handle.update(),
  })

  const more = createMenu(handle, {
    parent: edit.api,
    loop: false,
    onPresent: () => handle.update(),
  })

  const offsets = createMenu(handle, {
    onPresent: () => handle.update(),
  })

  const controlledOpts = () => ({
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
  const controlled = createMenu(handle, controlledOpts())

  return () => {
    syncing = true
    try {
      controlled.instance.setOptions({
        ...controlledOpts(),
        id: controlled.instance.id,
      })
    } finally {
      syncing = false
    }

    return (
      <div class="fixture">
        <button>Before</button>

        <button mix={edit.mix.trigger()}>Edit</button>
        {edit.open ? (
          <div class="popup" mix={edit.mix.content()}>
            <div
              class="item"
              mix={edit.mix.item("pin", {
                onSelect: (event) => {
                  event.preventDefault()
                  selections += 1
                  handle.update()
                },
              })}
            >
              Pin
            </div>
            <div
              class="item"
              mix={edit.mix.item("zoom", { closeOnSelect: false })}
            >
              Zoom in
            </div>
            <div
              class="item"
              mix={edit.mix.item("erase", { shortcut: "mod+backspace" })}
            >
              Erase
              <span mix={edit.mix.shortcut()}>
                {formatShortcut("mod+backspace", edit.state.apple)}
              </span>
            </div>
            <div
              class="item"
              mix={edit.mix.item("window", { shortcut: "alt+n" })}
            >
              New window
              <span mix={edit.mix.shortcut()}>
                {formatShortcut("alt+n", edit.state.apple)}
              </span>
            </div>
            <div class="separator" mix={edit.mix.separator()} />
            <div
              class="item"
              mix={edit.mix.checkboxItem("autosave", { closeOnSelect: true })}
            >
              Autosave
            </div>
            <div
              class="item"
              mix={edit.mix.checkboxItem("pinned", { checked: true })}
            >
              Pinned
            </div>
            <div
              mix={edit.mix.radioGroup({
                id: "align",
                name: "align",
                value: align,
                onValueChange: (next) => {
                  align = next
                  handle.update()
                },
              })}
            >
              <div
                class="label"
                mix={edit.mix.groupLabel({ id: "align", group: "align" })}
              >
                Align
              </div>
              <div
                class="item"
                mix={edit.mix.radioItem("left", { group: "align" })}
              >
                Left
              </div>
              <div
                class="item"
                mix={edit.mix.radioItem("right", { group: "align" })}
              >
                Right
              </div>
            </div>
            <div class="item" mix={share.mix.trigger({ disabled: true })}>
              Share
            </div>
            {share.open ? (
              <div class="popup" mix={share.mix.content()}>
                <div class="item" mix={share.mix.item("email")}>
                  Email
                </div>
              </div>
            ) : null}
            <div class="item" mix={more.mix.trigger()}>
              More
            </div>
            {more.open ? (
              <div class="popup" mix={more.mix.content()}>
                <div class="item" mix={more.mix.item("first")}>
                  First
                </div>
                <div class="item" mix={more.mix.item("last")}>
                  Last
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <button mix={offsets.mix.trigger()}>Offsets</button>
        {offsets.open ? (
          <div
            class="popup"
            mix={offsets.mix.content({
              sideOffset: 8,
              alignOffset: -4,
              collisionPadding: 24,
            })}
          >
            <div class="item" mix={offsets.mix.item("one")}>
              One
            </div>
            <div class="item" mix={offsets.mix.item("two")}>
              Two
            </div>
          </div>
        ) : null}

        <button mix={controlled.mix.trigger()}>Controlled</button>
        {controlled.open ? (
          <div class="popup" mix={controlled.mix.content()}>
            <div
              class="item"
              mix={controlled.mix.item("done", {
                onSelect: (event) => {
                  event.preventDefault()
                  open = false
                  handle.update()
                },
              })}
            >
              Done
            </div>
            <div class="item" mix={controlled.mix.item("later")}>
              Later
            </div>
          </div>
        ) : null}

        <button
          mix={on("click", () => {
            align = "right"
            handle.update()
          })}
        >
          Align right
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Selections">
          {selections}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
