import { createRoot, on, type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"

function Fixture(handle: Handle) {
  let action = ""
  let selections = 0
  let align = "left"
  let open = false

  ;(window as unknown as { __closeControlled: () => void }).__closeControlled =
    () => {
      open = false
      handle.update()
    }

  const edit = createMenu(handle, {
    onAction: (value) => {
      action = value
      handle.update()
    },
  })

  const share = createMenu(handle, {
    parent: edit.api,
  })

  const more = createMenu(handle, {
    parent: edit.api,
    loop: false,
  })

  const offsets = createMenu(handle)

  const controlledOpts = () => ({
    open,
    onOpenChange: (next: boolean) => {
      open = next
      handle.update()
    },
  })
  const controlled = createMenu(handle, controlledOpts())

  return () => {
    controlled.setOptions(controlledOpts())
    const editContent = edit.content()
    const shareContent = share.content()
    const moreContent = more.content()
    const offsetsContent = offsets.content({
      sideOffset: 8,
      alignOffset: -4,
      collisionPadding: 24,
    })
    const controlledContent = controlled.content()
    const alignment = edit.radioGroup({
      name: "align",
      value: align,
      onValueChange: (next) => {
        align = next
        handle.update()
      },
    })

    return (
      <div class="fixture">
        <button>Before</button>

        <button mix={edit.trigger()}>Edit</button>
        {editContent.present ? (
          <div class="popup" mix={editContent}>
            <div
              class="item"
              mix={edit.item("pin", {
                onSelect: (event) => {
                  event.preventDefault()
                  selections += 1
                  handle.update()
                },
              })}
            >
              Pin
            </div>
            <div class="item" mix={edit.item("zoom", { closeOnSelect: false })}>
              Zoom in
            </div>
            <div
              class="item"
              mix={edit.item("erase", { shortcut: "mod+backspace" })}
            >
              Erase
              <span mix={edit.shortcut()}>
                {formatShortcut("mod+backspace", edit.state.apple)}
              </span>
            </div>
            <div class="item" mix={edit.item("window", { shortcut: "alt+n" })}>
              New window
              <span mix={edit.shortcut()}>
                {formatShortcut("alt+n", edit.state.apple)}
              </span>
            </div>
            <div class="separator" mix={edit.separator()} />
            <div
              class="item"
              mix={edit.checkboxItem("autosave", { closeOnSelect: true })}
            >
              Autosave
            </div>
            <div
              class="item"
              mix={edit.checkboxItem("pinned", { checked: true })}
            >
              Pinned
            </div>
            <div mix={alignment}>
              <div class="label" mix={alignment.label()}>
                Align
              </div>
              <div class="item" mix={alignment.radioItem({ value: "left" })}>
                Left
              </div>
              <div class="item" mix={alignment.radioItem({ value: "right" })}>
                Right
              </div>
            </div>
            <div class="item" mix={share.trigger({ disabled: true })}>
              Share
            </div>
            {shareContent.present ? (
              <div class="popup" mix={shareContent}>
                <div class="item" mix={share.item("email")}>
                  Email
                </div>
              </div>
            ) : null}
            <div class="item" mix={more.trigger()}>
              More
            </div>
            {moreContent.present ? (
              <div class="popup" mix={moreContent}>
                <div class="item" mix={more.item("first")}>
                  First
                </div>
                <div class="item" mix={more.item("last")}>
                  Last
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <button mix={offsets.trigger()}>Offsets</button>
        {offsetsContent.present ? (
          <div class="popup" mix={offsetsContent}>
            <div class="item" mix={offsets.item("one")}>
              One
            </div>
            <div class="item" mix={offsets.item("two")}>
              Two
            </div>
          </div>
        ) : null}

        <button mix={controlled.trigger()}>Controlled</button>
        {controlledContent.present ? (
          <div class="popup" mix={controlledContent}>
            <div
              class="item"
              mix={controlled.item("done", {
                onSelect: (event) => {
                  event.preventDefault()
                  open = false
                  handle.update()
                },
              })}
            >
              Done
            </div>
            <div class="item" mix={controlled.item("later")}>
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
