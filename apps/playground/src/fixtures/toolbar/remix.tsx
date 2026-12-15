import { createRoot, on, type Handle, type RemixNode } from "remix/component"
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

function ToggleButton(
  handle: Handle<{ value: string; label: string; disabled?: boolean }>
) {
  const toggle = createToggle(handle, {
    value: handle.props.value,
    disabled: handle.props.disabled,
  })
  return () => (
    <button class="toggle" mix={toggle}>
      {handle.props.label}
    </button>
  )
}

function ToolbarToggleGroup(
  handle: Handle<{
    spec: typeof f.style | typeof f.alignment
    multiple: boolean
    onValueChange: (value: string[]) => void
  }>
) {
  const group = createToggleGroup(handle, {
    multiple: handle.props.multiple,
    defaultValue: handle.props.spec.defaultValue,
    onValueChange: handle.props.onValueChange,
  })
  return () => (
    <div
      class="toggle-group"
      aria-label={handle.props.spec.label}
      mix={group.group()}
    >
      <group.Context>
        {handle.props.spec.items.map((item) => (
          <ToggleButton
            key={item.value}
            value={item.value}
            label={item.label}
            disabled={
              "disabled" in item && typeof item.disabled === "boolean"
                ? item.disabled
                : undefined
            }
          />
        ))}
      </group.Context>
    </div>
  )
}

function SpellcheckToggle(
  handle: Handle<{
    toolbar: ReturnType<typeof createToolbar>
    onPressedChange: (pressed: boolean) => void
  }>
) {
  const spellcheck = createToggle(handle, {
    onPressedChange: handle.props.onPressedChange,
  })
  return () =>
    toolbarRenderedToggle() ? (
      <button class="toggle" mix={[handle.props.toolbar.button(), spellcheck]}>
        {f.spellcheck.label}
      </button>
    ) : (
      <button class="toggle" mix={spellcheck}>
        {f.spellcheck.label}
      </button>
    )
}

function ToolSegmented(handle: Handle) {
  const control = createSegmentedControl(handle, {
    defaultValue: f.tool.defaultValue,
  })
  return () => (
    <div aria-label={f.tool.label} mix={control}>
      {f.tool.items.map((item) => (
        <button key={item.value} mix={control.item(item.value)}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

function Fixture(handle: Handle) {
  let action = ""
  const isLockedMode = toolbarLocked()
  let locked = isLockedMode

  const toolbar = createToolbar(handle, {
    controller,
    ...toolbarOptions(),
  })

  const fontMenu = createMenu(handle, {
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

  const setAction = (next: string) => {
    action = next
    handle.update()
  }

  const lock = (label: string, item: RemixNode) =>
    isLockedMode ? (
      <div aria-label={label} mix={toolbar.group({ disabled: locked })}>
        <toolbar.Context disabled={locked}>{item}</toolbar.Context>
      </div>
    ) : (
      item
    )

  return () => {
    const fontMenuContent = fontMenu.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="toolbar" aria-label={f.label} mix={toolbar}>
          <toolbar.Context>
            {lock(
              "Locked style",
              <ToolbarToggleGroup
                spec={f.style}
                multiple={true}
                onValueChange={(value) =>
                  setAction(`${f.style.label}: ${value.join(", ") || "none"}`)
                }
              />
            )}
            <div mix={toolbar.separator()} />
            <ToolbarToggleGroup
              spec={f.alignment}
              multiple={false}
              onValueChange={(value) =>
                setAction(`${f.alignment.label}: ${value.join(", ") || "none"}`)
              }
            />
            <div mix={toolbar.separator()} />
            <button mix={fontMenu.trigger()}>{f.font.trigger}</button>
            {fontMenuContent.present ? (
              <div class="popup" mix={fontMenuContent}>
                {f.font.items.map((item) => (
                  <div key={item} class="item" mix={fontMenu.item(item)}>
                    {item}
                  </div>
                ))}
              </div>
            ) : null}
            <div mix={sizeInput}>
              <input aria-label={f.size.label} mix={sizeInput.control()} />
            </div>
            <input
              aria-label={f.comment.label}
              defaultValue={f.comment.defaultValue}
              mix={toolbar.input()}
            />
            <div
              class="toolbar-group"
              aria-label={f.history.label}
              mix={toolbar.group({ disabled: isLockedMode && locked })}
            >
              {f.history.items.map((item) => (
                <button
                  key={item.label}
                  mix={[
                    toolbar.button({
                      disabled:
                        "disabled" in item && typeof item.disabled === "boolean"
                          ? item.disabled
                          : undefined,
                      groupDisabled: isLockedMode && locked,
                    }),
                    on("click", () => {
                      setAction(item.label.toLowerCase())
                    }),
                  ]}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {lock(
              "Locked proofing",
              <SpellcheckToggle
                toolbar={toolbar}
                onPressedChange={(pressed) =>
                  setAction(`spellcheck: ${pressed ? "on" : "off"}`)
                }
              />
            )}
            {toolbarSegmented() ? lock("Locked tool", <ToolSegmented />) : null}
            {lock(
              "Locked help",
              <a
                href={f.help.href}
                mix={toolbar.link({ groupDisabled: isLockedMode && locked })}
              >
                {f.help.label}
              </a>
            )}
          </toolbar.Context>
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <button mix={on("click", () => controller.focus())}>
          Focus toolbar
        </button>
        <button
          mix={on("click", () => {
            locked = false
            handle.update()
          })}
        >
          Unlock
        </button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
