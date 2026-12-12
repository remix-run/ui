import { createRoot, type Handle } from "@remix-run/component"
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
    onPresent: () => handle.update(),
  })

  const share = createMenu(handle, {
    parent: file.api,
    onPresent: () => handle.update(),
  })

  const edit = createMenu(handle, {
    menubar: () => bar.api,
    onAction: setAction,
    onPresent: () => handle.update(),
  })

  const view = createMenu(handle, {
    menubar: () => bar.api,
    onCheckedChange: (checked, { value }) =>
      setAction(`${value}: ${checked ? "on" : "off"}`),
    onPresent: () => handle.update(),
  })

  const profiles = createMenu(handle, {
    menubar: () => bar.api,
    onPresent: () => handle.update(),
  })

  const help = createMenu(handle, {
    menubar: () => bar.api,
    onAction: setAction,
    onPresent: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="menubar" aria-label={f.label} mix={bar.mix.root()}>
        <button mix={file.mix.trigger()}>{f.file.trigger}</button>
        {file.open ? (
          <div class="popup" mix={file.mix.content()}>
            {f.file.items.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={file.mix.item(item.value, { shortcut: item.shortcut })}
              >
                {item.label}
              </div>
            ))}
            <div class="item" mix={share.mix.trigger()}>
              {f.file.share.trigger}
            </div>
            {share.open ? (
              <div class="popup" mix={share.mix.content()}>
                {f.file.share.items.map((item) => (
                  <div
                    key={item.value}
                    class="item"
                    mix={share.mix.item(item.value)}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            ) : null}
            <div class="separator" mix={file.mix.separator()} />
            <div class="item" mix={file.mix.item(f.file.print.value)}>
              {f.file.print.label}
            </div>
          </div>
        ) : null}

        <button mix={edit.mix.trigger()}>{f.edit.trigger}</button>
        {edit.open ? (
          <div class="popup" mix={edit.mix.content()}>
            {f.edit.items.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={edit.mix.item(item.value, { disabled: item.disabled })}
              >
                {item.label}
              </div>
            ))}
          </div>
        ) : null}

        <button mix={view.mix.trigger({ shortcut: f.view.shortcut })}>
          {f.view.trigger}
        </button>
        {view.open ? (
          <div class="popup" mix={view.mix.content()}>
            {f.view.checkboxes.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={view.mix.checkboxItem(item.value, {
                  defaultChecked: item.defaultChecked,
                })}
              >
                {item.label}
              </div>
            ))}
          </div>
        ) : null}

        <button mix={profiles.mix.trigger()}>{f.profiles.trigger}</button>
        {profiles.open ? (
          <div class="popup" mix={profiles.mix.content()}>
            <div
              mix={profiles.mix.radioGroup({
                id: "profiles",
                name: "profiles",
                defaultValue: f.profiles.defaultValue,
                onValueChange: (value) => setAction(`profile: ${value}`),
              })}
            >
              {f.profiles.items.map((item) => (
                <div
                  key={item.value}
                  class="item"
                  mix={profiles.mix.radioItem(item.value, {
                    group: "profiles",
                  })}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <button mix={help.mix.trigger({ disabled: true })}>
          {f.help.trigger}
        </button>
        {help.open ? (
          <div class="popup" mix={help.mix.content()}>
            {f.help.items.map((item) => (
              <div
                key={item.value}
                class="item"
                mix={help.mix.item(item.value)}
              >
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
