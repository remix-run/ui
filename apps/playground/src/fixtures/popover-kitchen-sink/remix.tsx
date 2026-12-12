import { createRoot, on, type Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import type { Variant } from "./variants"

function Nested(handle: Handle) {
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  const placement = { sideOffset: 8 }
  return () => (
    <>
      <button class={classes.trigger} mix={popover.mix.trigger()}>
        More
      </button>
      {popover.content(placement).present && (
        <div class={classes.content()} mix={popover.mix.content(placement)}>
          <div class={classes.arrow} mix={popover.mix.arrow()} />
          <h2 class={classes.title} mix={popover.mix.title()}>
            More options
          </h2>
          <button class={classes.button} mix={popover.mix.close()}>
            Done
          </button>
        </div>
      )}
    </>
  )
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
  const options = () => ({
    ...variant.options,
    controller: env.controller,
    container: env.container,
    ...(variant.controlled && { open }),
    onOpenChange(next: boolean, details: { reason: string }) {
      if (variant.controlled) {
        setOpen(next)
      }
      env.log(`openChange ${next} (${details.reason})`)
    },
  })

  const popover = createPopover(handle, {
    ...options(),
    onPresent: () => handle.update(),
  })

  function setOpen(next: boolean) {
    open = next
    popover.instance.setOptions({ ...options(), id: popover.instance.id })
    handle.update()
  }

  return () => {
    const popup = popover.content(content).present && (
      <div
        class={classes.content(variant.animation)}
        mix={popover.mix.content(content)}
      >
        {variant.arrow !== false && (
          <div class={classes.arrow} mix={popover.mix.arrow()} />
        )}
        {variant.titled !== false && (
          <h2 class={classes.title} mix={popover.mix.title()}>
            {variant.title}
          </h2>
        )}
        <p class={classes.description} mix={popover.mix.description()}>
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
          <button class={classes.button} mix={popover.mix.close()}>
            Close
          </button>
        </div>
      </div>
    )

    return (
      <div class="flex items-center gap-3">
        <button class={classes.trigger} mix={popover.mix.trigger()}>
          {variant.trigger ?? "Open"}
        </button>
        {popup &&
          (popover.viewport.present ? (
            <div mix={popover.mix.viewport()}>{popup}</div>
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
