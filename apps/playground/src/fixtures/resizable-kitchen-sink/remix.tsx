import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createResizable,
  createResizableController,
  type ResizableOptions,
} from "@ui-sdk/remix/resizable"
import { classes as c } from "./classes"
import { describe, isHandleDisabled, renderShell, type Log } from "./shell"
import { presets, type GroupSpec, type Variant } from "./variants"

function Group(
  handle: Handle<{
    group: GroupSpec
    log: Log
    nested?: boolean
    controller?: ResizableOptions["controller"]
    layout?: number[]
    onLayout?: (layout: number[]) => void
  }>
) {
  const options = () => ({
    ...handle.props.group.options,
    controller: handle.props.controller,
    layout: handle.props.layout,
    onLayoutChange(layout: number[], details: { reason: string }) {
      handle.props.log.change(`${describe(layout)} (${details.reason})`)
      handle.props.onLayout?.(layout)
    },
    onLayoutCommit(layout: number[], details: { reason: string }) {
      handle.props.log.commit(`${describe(layout)} (${details.reason})`)
    },
  })
  const resizable = createResizable(handle, options())
  let layout = handle.props.layout

  return () => {
    const { group, log, nested } = handle.props
    if (layout !== handle.props.layout) {
      layout = handle.props.layout
      resizable.instance.setOptions({ ...options(), id: resizable.instance.id })
    }
    return (
      <div class={nested ? c.nested : c.group} mix={resizable.mix.root()}>
        {group.panels.flatMap(({ label, nested: inner, ...sizes }, index) => [
          index > 0 && (
            <div
              key={`handle-${label}`}
              class={c.handle}
              aria-label={`Resize ${group.panels[index - 1].label}`}
              mix={resizable.mix.handle({
                disabled: isHandleDisabled(group, index - 1),
              })}
            />
          ),
          <div key={label} class={c.panel} mix={resizable.mix.panel(sizes)}>
            {inner ? <Group group={inner} log={log} nested /> : label}
          </div>,
        ])}
      </div>
    )
  }
}

function Card(handle: Handle<{ variant: Variant; log: Log }>) {
  const { variant, log } = handle.props
  const controller = createResizableController()
  let layout = presets[0]
  let extra = false

  function setLayout(next: number[]) {
    layout = next
    handle.update()
  }

  return () => {
    const group = extra
      ? {
          ...variant.group,
          panels: [...variant.group.panels, { label: "Extra", id: "extra" }],
        }
      : variant.group
    let body = (
      <Group
        group={group}
        log={log}
        controller={variant.controller ? controller : undefined}
        {...(variant.controlled && { layout, onLayout: setLayout })}
      />
    )
    if (variant.place === "rtl") {
      body = <div dir="rtl">{body}</div>
    } else if (variant.place === "transformed") {
      body = <div class={c.transformed}>{body}</div>
    } else if (variant.place === "scroll") {
      body = <div class={c.scroll}>{body}</div>
    }

    return (
      <>
        {body}
        <div class={c.row}>
          {variant.controlled &&
            presets.map((preset) => (
              <button
                key={describe(preset)}
                type="button"
                class={c.button}
                mix={on("click", () => setLayout(preset))}
              >
                Set {describe(preset)}
              </button>
            ))}
          {variant.controller && (
            <>
              <button
                type="button"
                class={c.button}
                mix={on("click", () => {
                  controller.collapse("sidebar")
                })}
              >
                Collapse
              </button>
              <button
                type="button"
                class={c.button}
                mix={on("click", () => {
                  controller.expand("sidebar")
                })}
              >
                Expand
              </button>
              <button
                type="button"
                class={c.button}
                mix={on("click", () => {
                  controller.resize("sidebar", "160px")
                })}
              >
                160px
              </button>
            </>
          )}
          {variant.conditional && (
            <button
              type="button"
              class={c.button}
              mix={on("click", () => {
                extra = !extra
                handle.update()
              })}
            >
              {extra ? "Remove panel" : "Add panel"}
            </button>
          )}
        </div>
      </>
    )
  }
}

function mount(root: HTMLElement) {
  renderShell(root, "remix", (slot, variant, log) =>
    createRoot(slot).render(<Card variant={variant} log={log} />)
  )
}

export { mount }
