import { createRoot, on, type Handle } from "remix/component"
import { createInput } from "@ui-sdk/remix/input"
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
  })
  return () => (
    <>
      <button class={classes.item} mix={menu.trigger()}>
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
    <div class={classes.bar} aria-label={variant.title} mix={bar.root()}>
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

function ToolbarToggle(handle: Handle<{ value: string; label: string }>) {
  const toggle = createToggle(handle, { value: handle.props.value })
  return () => (
    <button class={classes.item} mix={toggle}>
      {handle.props.label}
    </button>
  )
}

function StyleToggleGroup(
  handle: Handle<{ onChange: (value: string[]) => void }>
) {
  const style = createToggleGroup(handle, {
    multiple: true,
    onValueChange: handle.props.onChange,
  })
  return () => (
    <div class={classes.group} aria-label="Style" mix={style.group()}>
      <style.Context>
        <ToolbarToggle value="bold" label="Bold" />
        <ToolbarToggle value="italic" label="Italic" />
      </style.Context>
    </div>
  )
}

function WrapToggle(handle: Handle<{ onChange: (pressed: boolean) => void }>) {
  const wrap = createToggle(handle, { onPressedChange: handle.props.onChange })
  return () => (
    <button class={classes.item} mix={wrap}>
      Wrap
    </button>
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

  const font = createMenu(handle, {
    onAction: (value) => env.log(`font ${value}`),
  })
  const zoom = createSelect(handle, {
    defaultValue: "100",
    onValueChange: (value) => env.log(`zoom ${value}`),
  })
  const size = createNumberInput(handle, {
    defaultValue: 14,
    onValueChange: (value) => env.log(`size ${value}`),
  })
  const find = createInput(handle)
  const log = (message: string) =>
    on<HTMLButtonElement, "click">("click", () => env.log(message))

  return () => {
    const fontContent = font.content()
    const zoomValue = zoom.value()
    const zoomContent = zoom.content()
    return (
      <div class={classes.bar} aria-label={variant.title} mix={toolbar.root()}>
        <toolbar.Context>
          {variant.content === "basic" && (
            <>
              <StyleToggleGroup
                onChange={(value) => env.log(`style [${value}]`)}
              />
              <div class={classes.separator} mix={toolbar.separator()} />
              <button
                class={classes.item}
                mix={[toolbar.button(), log("undo")]}
              >
                Undo
              </button>
              <button
                class={classes.item}
                mix={[
                  toolbar.button({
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
                mix={toolbar.link()}
              >
                Help
              </a>
            </>
          )}
          {variant.content === "composed" && (
            <>
              <button class={classes.item} mix={font.trigger()}>
                Font
              </button>
              {fontContent.present && (
                <div class={classes.popup} mix={fontContent}>
                  {["Sans", "Serif", "Mono"].map((name) => (
                    <div
                      key={name}
                      class={classes.menuItem}
                      mix={font.item(name)}
                    >
                      {name}
                    </div>
                  ))}
                </div>
              )}
              <button
                class={classes.item}
                aria-label="Zoom"
                mix={zoom.trigger()}
              >
                <span mix={zoomValue}>{zoomValue.state.label}</span>
              </button>
              {zoomContent.present && (
                <div class={classes.popup} mix={zoomContent}>
                  {["50", "100", "200"].map((percent) => (
                    <div
                      key={percent}
                      class={classes.menuItem}
                      mix={zoom.item(percent)}
                    >
                      {percent}%
                    </div>
                  ))}
                </div>
              )}
              <input
                class={classes.input}
                aria-label="Size"
                mix={size.control()}
              />
              <input
                class={classes.input}
                aria-label="Find"
                placeholder="Find"
                mix={find.root()}
              />
            </>
          )}
          {variant.content === "groups" && (
            <>
              <div
                class={classes.group}
                aria-label="Clipboard"
                mix={toolbar.group()}
              >
                <button
                  class={classes.item}
                  mix={[toolbar.button(), log("cut")]}
                >
                  Cut
                </button>
                <button
                  class={classes.item}
                  mix={[toolbar.button(), log("copy")]}
                >
                  Copy
                </button>
              </div>
              <div class={classes.separator} mix={toolbar.separator()} />
              <div
                class={classes.group}
                aria-label="History"
                mix={toolbar.group({ disabled: true })}
              >
                <button
                  class={classes.item}
                  mix={[toolbar.button({ groupDisabled: true }), log("undo")]}
                >
                  Undo
                </button>
                <button
                  class={classes.item}
                  mix={[toolbar.button({ groupDisabled: true }), log("redo")]}
                >
                  Redo
                </button>
              </div>
              <WrapToggle onChange={(pressed) => env.log(`wrap ${pressed}`)} />
            </>
          )}
        </toolbar.Context>
      </div>
    )
  }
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
