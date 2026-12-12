import { createRoot, on, type Handle } from "@remix-run/component"
import { input } from "@ui-sdk/remix/input"
import { createMenu, type MenuData } from "@ui-sdk/remix/menu"
import { createMenubar, createMenubarController } from "@ui-sdk/remix/menubar"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { createSelect } from "@ui-sdk/remix/select"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { createToolbar, createToolbarController } from "@ui-sdk/remix/toolbar"
import { MenuEntries } from "../menu-kitchen-sink/remix"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { menus, type Variant } from "./variants"

const { file, edit, view, profiles } = menus
const presentation = {
  popup: classes.popup,
  item: classes.menuItem,
  separator: classes.separator,
}
const menuItems: MenuData[] = [
  [
    ...file.items,
    {
      type: "submenu",
      label: "Share",
      items: file.share.map((label) => ({ value: label, label })),
    },
  ],
  edit.items,
  view.checkboxes.map((item) => ({ type: "checkbox", ...item })),
  [
    {
      type: "radio-group",
      name: "profile",
      defaultValue: "Benoit",
      items: profiles.radios.map((label) => ({ value: label, label })),
    },
  ],
]

function BarMenu(
  handle: Handle<{
    menubar: ReturnType<typeof createMenubar>
    data: boolean
    label: string
    items: MenuData
    env: Env
  }>
) {
  const { menubar, data, label, items, env } = handle.props
  const menu = createMenu(handle, {
    menubar: () => menubar.api,
    items: data ? items : undefined,
    onAction: (value) => env.log(`action ${value}`),
    onOpenChange: (open, details) =>
      env.log(`openChange ${open} (${details.reason}, ${details.source})`),
    onCheckedChange: (checked, details) =>
      env.log(`${details.value} ${checked}`),
    onValueChange: (value) => env.log(`profile ${value}`),
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button class={classes.item} mix={menu.mix.trigger()}>
        {label}
      </button>
      <MenuEntries menu={menu} items={items} presentation={presentation} />
    </>
  )
}

function Menubar(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const controller = variant.controller ? createMenubarController() : undefined
  const bar = createMenubar(handle, { ...variant.options, controller })
  if (controller) {
    handle.queueTask(() => {
      env.controls([
        ["focus()", () => controller.focus()],
        ["isOpen()", () => controller.isOpen()],
        ["close()", () => controller.close()],
      ])
    })
  }
  const composition = [
    ...menuItems.slice(0, 3),
    [
      ...menuItems[3],
      { type: "separator" as const },
      { value: "manage", label: "Manage…" },
    ],
  ]
  return () => (
    <div class={classes.bar} aria-label={variant.title} mix={bar.mix.root()}>
      {[file, edit, view, profiles].map(({ trigger }, index) => (
        <BarMenu
          key={trigger}
          menubar={bar}
          data={!!variant.data}
          label={trigger}
          items={(variant.data ? menuItems : composition)[index]}
          env={env}
        />
      ))}
    </div>
  )
}

function Toolbar(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const controller = variant.controller ? createToolbarController() : undefined
  const toolbar = createToolbar(handle, { ...variant.options, controller })
  if (controller) {
    handle.queueTask(() => {
      env.controls([["focus()", () => controller.focus()]])
    })
  }

  const scope = () => toolbar.api.internal.scopeIn(false)
  const style = createToggleGroup(handle, {
    toolbar: scope,
    multiple: true,
    onValueChange: (value) => env.log(`style [${value}]`),
  })
  const bold = createToggle(handle, {
    value: "bold",
    group: () => style.api,
    toolbar: scope,
  })
  const italic = createToggle(handle, {
    value: "italic",
    group: () => style.api,
    toolbar: scope,
  })
  const wrap = createToggle(handle, {
    toolbar: scope,
    onPressedChange: (pressed) => env.log(`wrap ${pressed}`),
  })
  const font = createMenu(handle, {
    onAction: (value) => env.log(`font ${value}`),
    onPresent: () => handle.update(),
  })
  const zoom = createSelect(handle, {
    defaultValue: "100",
    onValueChange: (value) => env.log(`zoom ${value}`),
    onChange: () => handle.update(),
  })
  const size = createNumberInput(handle, {
    defaultValue: 14,
    onValueChange: (value) => env.log(`size ${value}`),
  })
  const log = (message: string) =>
    on<HTMLButtonElement, "click">("click", () => env.log(message))

  return () => (
    <div
      class={classes.bar}
      aria-label={variant.title}
      mix={toolbar.mix.root()}
    >
      {variant.content === "basic" && (
        <>
          <div class={classes.group} aria-label="Style" mix={style.mix.group()}>
            <button class={classes.item} mix={bold.mix.root()}>
              Bold
            </button>
            <button class={classes.item} mix={italic.mix.root()}>
              Italic
            </button>
          </div>
          <div class={classes.separator} mix={toolbar.mix.separator()} />
          <button
            class={classes.item}
            mix={[toolbar.mix.button(), log("undo")]}
          >
            Undo
          </button>
          <button
            class={classes.item}
            mix={[
              toolbar.mix.button({
                disabled: true,
                focusableWhenDisabled: !variant.skipDisabled,
              }),
              log("redo"),
            ]}
          >
            Redo
          </button>
          <a
            class={classes.item}
            href="#kitchen-sink-help"
            mix={toolbar.mix.link()}
          >
            Help
          </a>
        </>
      )}
      {variant.content === "composed" && (
        <>
          <button
            class={classes.item}
            mix={[toolbar.mix.button(), font.mix.trigger()]}
          >
            Font
          </button>
          {font.content.present && (
            <div class={classes.popup} mix={font.mix.content()}>
              {["Sans", "Serif", "Mono"].map((name) => (
                <div
                  key={name}
                  class={classes.menuItem}
                  mix={font.mix.item(name)}
                >
                  {name}
                </div>
              ))}
            </div>
          )}
          <button
            class={classes.item}
            aria-label="Zoom"
            mix={[toolbar.mix.button(), zoom.mix.trigger()]}
          >
            <span mix={zoom.mix.value()}>{zoom.value.label}</span>
          </button>
          {zoom.content.present && (
            <div class={classes.popup} mix={zoom.mix.content()}>
              {["50", "100", "200"].map((percent) => (
                <div
                  key={percent}
                  class={classes.menuItem}
                  mix={zoom.mix.item(percent)}
                >
                  {percent}%
                </div>
              ))}
            </div>
          )}
          <input
            class={classes.input}
            aria-label="Size"
            mix={[toolbar.mix.input(), size.mix.control()]}
          />
          <input
            class={classes.input}
            aria-label="Find"
            placeholder="Find"
            mix={[toolbar.mix.input(), input()]}
          />
        </>
      )}
      {variant.content === "groups" && (
        <>
          <div
            class={classes.group}
            aria-label="Clipboard"
            mix={toolbar.mix.group()}
          >
            <button
              class={classes.item}
              mix={[toolbar.mix.button(), log("cut")]}
            >
              Cut
            </button>
            <button
              class={classes.item}
              mix={[toolbar.mix.button(), log("copy")]}
            >
              Copy
            </button>
          </div>
          <div class={classes.separator} mix={toolbar.mix.separator()} />
          <div
            class={classes.group}
            aria-label="History"
            mix={toolbar.mix.group({ disabled: true })}
          >
            <button
              class={classes.item}
              mix={[toolbar.mix.button({ groupDisabled: true }), log("undo")]}
            >
              Undo
            </button>
            <button
              class={classes.item}
              mix={[toolbar.mix.button({ groupDisabled: true }), log("redo")]}
            >
              Redo
            </button>
          </div>
          <button class={classes.item} mix={wrap.mix.root()}>
            Wrap
          </button>
        </>
      )}
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(
      variant.section === "Toolbar" ? (
        <Toolbar variant={variant} env={env} />
      ) : (
        <Menubar variant={variant} env={env} />
      )
    )
  })
}

export { mount }
