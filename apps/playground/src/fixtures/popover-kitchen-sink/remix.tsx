import { createRoot, on, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import type { Variant } from "./variants"

function Nested(handle: Handle) {
  const popover = createPopover(handle)
  const placement = { sideOffset: 8 }
  return () => {
    const popoverContent = popover.content(placement)
    return (
      <>
        <button class={classes.trigger} mix={popover.trigger()}>
          More
        </button>
        {popoverContent.present && (
          <div class={classes.content()} mix={popoverContent}>
            <div class={classes.arrow} mix={popover.arrow()} />
            <h2 class={classes.title} mix={popover.title()}>
              More options
            </h2>
            <button class={classes.button} mix={popover.close()}>
              Done
            </button>
          </div>
        )}
      </>
    )
  }
}

function body(variant: Variant) {
  switch (variant.body) {
    case "text":
      return null
    case "long":
      return Array.from({ length: 30 }, (_, index) => (
        <p key={index}>Line {index + 1}</p>
      ))
    case "nested":
      return <Nested />
    default:
      return (
        <label class="mb-3 flex flex-col gap-1">
          Name
          <input class={classes.input} defaultValue="Ada" />
        </label>
      )
  }
}

function Popover(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  let open = false
  const content = { sideOffset: 8, ...variant.content, anchor: env.anchor }
  const popover = createPopover(handle, {
    ...variant.options,
    controller: env.controller,
    container: env.container,
    ...(variant.controlled && { open }),
    onOpenChange(next, details) {
      if (variant.controlled) {
        setOpen(next)
      }
      env.log(`openChange ${next} (${details.reason})`)
    },
  })

  function setOpen(next: boolean) {
    open = next
    handle.update()
  }

  return () => {
    if (variant.controlled) {
      popover.setOptions({ open })
    }
    const popoverContent = popover.content(content)
    const popup = popoverContent.present && (
      <div class={classes.content(variant.animation)} mix={popoverContent}>
        {variant.arrow !== false && (
          <div class={classes.arrow} mix={popover.arrow()} />
        )}
        {variant.titled !== false && (
          <h2 class={classes.title} mix={popover.title()}>
            {variant.title}
          </h2>
        )}
        <p class={classes.description} mix={popover.description()}>
          {variant.note ?? "A popover."}
        </p>
        {body(variant)}
        <div class="flex gap-2">
          <button
            class={classes.button}
            data-save=""
            mix={on("click", () => {
              env.log("save")
            })}
          >
            Save
          </button>
          <button class={classes.button} mix={popover.close()}>
            Close
          </button>
        </div>
      </div>
    )

    const popoverViewport = popover.viewport()
    return (
      <div class="flex items-center gap-3">
        <button class={classes.trigger} mix={popover.trigger()}>
          {variant.trigger ?? "Open"}
        </button>
        {popup &&
          (popoverViewport.present ? (
            <div mix={popoverViewport}>{popup}</div>
          ) : (
            popup
          ))}
        {variant.controlled && (
          <label class="flex items-center gap-1.5 text-xs text-neutral-600">
            <input
              type="checkbox"
              checked={open}
              mix={on("change", (event) => {
                setOpen(event.currentTarget.checked)
              })}
            />
            open
          </label>
        )}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Popover variant={variant} env={env} />)
  )
}

export { mount }
