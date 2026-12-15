import { createRoot, type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createMenubar, createMenubarController } from "@ui-sdk/remix/menubar"
import { menubarFixture as f, menubarOptions } from "tests/fixtures/menubar.ts"

const controller = createMenubarController()

function Fixture(handle: Handle) {
  handle.queueTask(() => {
    Object.assign(window, { __menubar: controller })
  })
  let action = ""
  const setAction = (next: string) => {
    action = next
    handle.update()
  }

  const bar = createMenubar(handle, {
    controller,
    ...menubarOptions(),
  })

  const file = createMenu(handle, {
    menubar: () => bar.api,
    onAction: setAction,
  })

  const share = createMenu(handle, {
    parent: file.api,
  })

  const edit = createMenu(handle, {
    menubar: () => bar.api,
    onAction: setAction,
  })

  const view = createMenu(handle, {
    menubar: () => bar.api,
    onCheckedChange: (checked, { value }) =>
      setAction(`${value}: ${checked ? "on" : "off"}`),
  })

  const profiles = createMenu(handle, {
    menubar: () => bar.api,
  })

  const help = createMenu(handle, {
    menubar: () => bar.api,
    onAction: setAction,
  })

  return () => {
    const fileContent = file.content()
    const shareContent = share.content()
    const editContent = edit.content()
    const viewContent = view.content()
    const profilesContent = profiles.content()
    const group = profiles.radioGroup({
      name: "profiles",
      defaultValue: f.profiles.defaultValue,
      onValueChange: (value) => setAction(`profile: ${value}`),
    })
    const helpContent = help.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="menubar" aria-label={f.label} mix={bar.root()}>
          <button mix={file.trigger()}>{f.file.trigger}</button>
          {fileContent.present ? (
            <div class="popup" mix={fileContent}>
              {f.file.items.map((item) => (
                <div
                  key={item.value}
                  class="item"
                  mix={file.item(item.value, { shortcut: item.shortcut })}
                >
                  {item.label}
                </div>
              ))}
              <div class="item" mix={share.trigger()}>
                {f.file.share.trigger}
              </div>
              {shareContent.present ? (
                <div class="popup" mix={shareContent}>
                  {f.file.share.items.map((item) => (
                    <div
                      key={item.value}
                      class="item"
                      mix={share.item(item.value)}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
              ) : null}
              <div class="separator" mix={file.separator()} />
              <div class="item" mix={file.item(f.file.print.value)}>
                {f.file.print.label}
              </div>
            </div>
          ) : null}

          <button mix={edit.trigger()}>{f.edit.trigger}</button>
          {editContent.present ? (
            <div class="popup" mix={editContent}>
              {f.edit.items.map((item) => (
                <div
                  key={item.value}
                  class="item"
                  mix={edit.item(item.value, { disabled: item.disabled })}
                >
                  {item.label}
                </div>
              ))}
            </div>
          ) : null}

          <button mix={view.trigger({ shortcut: f.view.shortcut })}>
            {f.view.trigger}
          </button>
          {viewContent.present ? (
            <div class="popup" mix={viewContent}>
              {f.view.checkboxes.map((item) => (
                <div
                  key={item.value}
                  class="item"
                  mix={view.checkboxItem(item.value, {
                    defaultChecked: item.defaultChecked,
                  })}
                >
                  {item.label}
                </div>
              ))}
            </div>
          ) : null}

          <button mix={profiles.trigger()}>{f.profiles.trigger}</button>
          {profilesContent.present ? (
            <div class="popup" mix={profilesContent}>
              <div mix={group}>
                {f.profiles.items.map((item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={group.radioItem({ value: item.value })}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <button mix={help.trigger({ disabled: true })}>
            {f.help.trigger}
          </button>
          {helpContent.present ? (
            <div class="popup" mix={helpContent}>
              {f.help.items.map((item) => (
                <div key={item.value} class="item" mix={help.item(item.value)}>
                  {item.label}
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <button>After</button>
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

export { Fixture, mount }
