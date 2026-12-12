import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { createSegmentedControl } from "@ui-sdk/remix/segmented-control"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { createToolbar, createToolbarController } from "@ui-sdk/remix/toolbar"
import {
  toolbarFixture as f,
  toolbarLocked,
  toolbarOptions,
  toolbarRenderedToggle,
  toolbarSegmented,
} from "tests/fixtures/toolbar.ts"

const controller = createToolbarController()

function Fixture(handle: Handle) {
  let action = ""
  const isLockedMode = toolbarLocked()
  let locked = isLockedMode

  const toolbar = createToolbar(handle, {
    controller,
    ...toolbarOptions(),
  })

  const scope = (inGroup = false) =>
    toolbar.api.internal.scopeIn(inGroup && isLockedMode && locked)

  const styleGroupOpts = () => ({
    multiple: true,
    defaultValue: f.style.defaultValue,
    toolbar: () => scope(true),
    onValueChange(value: string[]) {
      action = `${f.style.label}: ${value.join(", ") || "none"}`
      handle.update()
    },
  })
  const styleGroup = createToggleGroup(handle, styleGroupOpts())
  const styleToggleOpts = (item: (typeof f.style.items)[number]) => ({
    value: item.value,
    disabled:
      "disabled" in item && typeof item.disabled === "boolean"
        ? item.disabled
        : undefined,
    group: () => styleGroup.api,
    toolbar: () => scope(true),
  })
  const styleToggles = f.style.items.map((item) =>
    createToggle(handle, styleToggleOpts(item))
  )

  const alignGroup = createToggleGroup(handle, {
    multiple: false,
    defaultValue: f.alignment.defaultValue,
    toolbar: () => scope(false),
    onValueChange(value) {
      action = `${f.alignment.label}: ${value.join(", ") || "none"}`
      handle.update()
    },
  })
  const alignToggles = f.alignment.items.map((item) =>
    createToggle(handle, {
      value: item.value,
      disabled:
        "disabled" in item && typeof item.disabled === "boolean"
          ? item.disabled
          : undefined,
      group: () => alignGroup.api,
      toolbar: () => scope(false),
    })
  )

  const fontMenu = createMenu(handle, {
    onPresent: () => handle.update(),
    onAction(value) {
      action = `font: ${value}`
      handle.update()
    },
  })

  const sizeInput = createNumberInput(handle, {
    defaultValue: f.size.defaultValue,
    onValueChange(value) {
      action = `size: ${value}`
      handle.update()
    },
  })

  const spellcheckOpts = () => ({
    toolbar: () => scope(true),
    onPressedChange(pressed: boolean) {
      action = `spellcheck: ${pressed ? "on" : "off"}`
      handle.update()
    },
  })
  const spellcheck = createToggle(handle, spellcheckOpts())

  const toolControlOpts = () => ({
    defaultValue: f.tool.defaultValue,
    toolbar: () => scope(true),
  })
  const toolControl = toolbarSegmented()
    ? createSegmentedControl(handle, toolControlOpts())
    : undefined

  function syncLocked() {
    styleGroup.instance.setOptions({
      ...styleGroupOpts(),
      id: styleGroup.instance.id,
    })
    f.style.items.forEach((item, i) =>
      styleToggles[i].instance.setOptions({
        ...styleToggleOpts(item),
        id: styleToggles[i].instance.id,
      })
    )
    spellcheck.instance.setOptions({
      ...spellcheckOpts(),
      id: spellcheck.instance.id,
    })
    toolControl?.instance.setOptions({
      ...toolControlOpts(),
      id: toolControl.instance.id,
    })
  }

  const renderToggleGroup = (
    spec: typeof f.style,
    grp: ReturnType<typeof createToggleGroup>,
    toggles: ReturnType<typeof createToggle>[]
  ) => (
    <div class="toggle-group" aria-label={spec.label} mix={grp.mix.group()}>
      {spec.items.map((item, i) => (
        <button key={item.value} class="toggle" mix={toggles[i].mix.root()}>
          {item.label}
        </button>
      ))}
    </div>
  )

  const lock = (label: string, item: RemixNode) =>
    isLockedMode ? (
      <div aria-label={label} mix={toolbar.mix.group({ disabled: locked })}>
        {item}
      </div>
    ) : (
      item
    )

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="toolbar" aria-label={f.label} mix={toolbar.mix.root()}>
        {lock(
          "Locked style",
          renderToggleGroup(f.style, styleGroup, styleToggles)
        )}
        <div mix={toolbar.mix.separator()} />
        {renderToggleGroup(f.alignment, alignGroup, alignToggles)}
        <div mix={toolbar.mix.separator()} />
        <button mix={[toolbar.mix.button(), fontMenu.mix.trigger()]}>
          {f.font.trigger}
        </button>
        {fontMenu.open ? (
          <div class="popup" mix={fontMenu.mix.content()}>
            {f.font.items.map((item) => (
              <div key={item} class="item" mix={fontMenu.mix.item(item)}>
                {item}
              </div>
            ))}
          </div>
        ) : null}
        <div mix={sizeInput.mix.root()}>
          <input
            aria-label={f.size.label}
            mix={[toolbar.mix.input(), sizeInput.mix.control()]}
          />
        </div>
        <input
          aria-label={f.comment.label}
          defaultValue={f.comment.defaultValue}
          mix={toolbar.mix.input()}
        />
        <div
          class="toolbar-group"
          aria-label={f.history.label}
          mix={toolbar.mix.group({ disabled: isLockedMode && locked })}
        >
          {f.history.items.map((item) => (
            <button
              key={item.label}
              mix={[
                toolbar.mix.button({
                  disabled:
                    "disabled" in item && typeof item.disabled === "boolean"
                      ? item.disabled
                      : undefined,
                  groupDisabled: isLockedMode && locked,
                }),
                on("click", () => {
                  action = item.label.toLowerCase()
                  handle.update()
                }),
              ]}
            >
              {item.label}
            </button>
          ))}
        </div>
        {lock(
          "Locked proofing",
          toolbarRenderedToggle() ? (
            <button
              class="toggle"
              mix={[toolbar.mix.button(), spellcheck.mix.root()]}
            >
              {f.spellcheck.label}
            </button>
          ) : (
            <button class="toggle" mix={spellcheck.mix.root()}>
              {f.spellcheck.label}
            </button>
          )
        )}
        {toolControl
          ? lock(
              "Locked tool",
              <div aria-label={f.tool.label} mix={toolControl.mix.root()}>
                {f.tool.items.map((item) => (
                  <button
                    key={item.value}
                    mix={toolControl.mix.item(item.value)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )
          : null}
        {lock(
          "Locked help",
          <a
            href={f.help.href}
            mix={toolbar.mix.link({ groupDisabled: isLockedMode && locked })}
          >
            {f.help.label}
          </a>
        )}
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <button mix={on("click", () => controller.focus())}>Focus toolbar</button>
      <button
        mix={on("click", () => {
          locked = false
          syncLocked()
          handle.update()
        })}
      >
        Unlock
      </button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
