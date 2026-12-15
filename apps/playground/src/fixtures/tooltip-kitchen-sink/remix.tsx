import { createRoot, on, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { rows, toolbar, type Variant } from "./variants"

type Props = { variant: Variant; env: Env }

function renderContent(
  tip: Pick<ReturnType<typeof createTooltip>, "content" | "shortcut" | "arrow">,
  { variant, env }: Props,
  text: string,
  shortcut?: string
) {
  const placement = { sideOffset: 6, ...variant.content, anchor: env.anchor }
  const content = tip.content(placement)
  if (!content.present) {
    return null
  }
  const tipShortcut = tip.shortcut({ shortcut })
  return (
    <div class={classes.content(variant.animation)} mix={content}>
      {variant.arrow !== false && (
        <div class={classes.arrow} mix={tip.arrow()} />
      )}
      {text}
      {shortcut && (
        <kbd class={classes.shortcut} mix={tipShortcut}>
          {tipShortcut.state.text}
        </kbd>
      )}
    </div>
  )
}

function VariantTooltip(handle: Handle<Props>) {
  const { variant, env } = handle.props
  let open = false
  let copied = false
  const createTip = (shortcut?: string) =>
    createTooltip(handle, {
      ...variant.options,
      container: env.container,
      controller: env.controller,
      ...(variant.controlled && { open }),
      ...(shortcut && { shortcut }),
      onOpenChange(next, details) {
        open = next
        env.log(`openChange ${next} (${details.reason})`)
        if (variant.controlled) {
          handle.update()
        }
      },
      onOpenChangeComplete(next) {
        if (!next && copied) {
          copied = false
          handle.update()
        }
        env.log(`openChangeComplete ${next}`)
      },
    })
  const tip = createTip()
  const toolbarTips =
    variant.compose === "toolbar"
      ? toolbar.map((item) => ({ ...item, tip: createTip(item.shortcut) }))
      : []
  const hasPopover =
    variant.compose === "in-popover" || variant.compose === "popover-trigger"
  const popover = hasPopover
    ? createPopover(handle, {
        container: env.container,
        onOpenChange(next, details) {
          if (variant.compose === "popover-trigger") {
            env.log(`popover openChange ${next} (${details.reason})`)
          }
        },
      })
    : undefined

  const press = on<HTMLElement, "click">("click", () => {
    if (variant.ariaDisabled) {
      env.log("press ignored, aria-disabled")
      return
    }
    if (variant.copy) {
      copied = true
      handle.update()
    }
    env.log("press")
  })

  return () => {
    if (variant.controlled) {
      tip.setOptions({ open })
      for (const item of toolbarTips) {
        item.tip.setOptions({ open })
      }
    }
    const shortcut = variant.partShortcut ?? variant.options?.shortcut
    if (variant.compose === "toolbar") {
      return (
        <div role="toolbar" aria-label="Formatting" class={classes.toolbar}>
          {toolbarTips.map(({ text, icon, shortcut, tip }) => (
            <div key={text}>
              <button class={classes.toolbarButton} mix={tip.trigger()}>
                <span aria-hidden="true">{icon}</span>
              </button>
              {renderContent(tip, handle.props, text, shortcut)}
            </div>
          ))}
        </div>
      )
    }
    if (variant.controller) {
      return (
        <div class="flex gap-2">
          {rows.map((row) => (
            <button
              key={row}
              class={classes.trigger}
              mix={tip.trigger({ id: row, payload: row })}
            >
              {row}
            </button>
          ))}
          {renderContent(
            tip,
            handle.props,
            `Open ${tip.content().state.payload ?? "nothing"}`,
            shortcut
          )}
        </div>
      )
    }

    const inside = variant.compose === "in-popover"
    const text = copied ? "Copied" : (variant.text ?? variant.title)
    const popoverContent = popover?.content({ sideOffset: 8 })
    const popup = popover && popoverContent?.present && (
      <div class={classes.popover} mix={popoverContent}>
        <h2 class={classes.popoverTitle} mix={popover.title()}>
          {inside ? "Formatting" : "Profile settings"}
        </h2>
        <div class="flex gap-2">
          {inside && (
            <button class={classes.button} mix={tip.trigger()}>
              Help
            </button>
          )}
          {inside &&
            renderContent(tip, handle.props, "Opens the help center", shortcut)}
          <button class={classes.button} mix={popover.close()}>
            Close
          </button>
        </div>
      </div>
    )
    if (inside && popover) {
      return (
        <>
          <button class={classes.trigger} mix={popover.trigger()}>
            {variant.trigger}
          </button>
          {popup}
        </>
      )
    }

    return (
      <div class="flex items-center gap-3">
        {variant.compose === "link" ? (
          <a href="#docs" class={classes.link} mix={[tip.trigger(), press]}>
            {variant.trigger}
          </a>
        ) : (
          <button
            class={variant.icon ? classes.iconTrigger : classes.trigger}
            aria-label={variant.label}
            aria-disabled={variant.ariaDisabled || undefined}
            mix={
              popover
                ? [tip.trigger(), popover.trigger()]
                : [tip.trigger(), press]
            }
          >
            {variant.icon ? (
              <span aria-hidden="true">{variant.trigger}</span>
            ) : (
              (variant.trigger ?? "Hover me")
            )}
          </button>
        )}
        {renderContent(tip, handle.props, text, shortcut)}
        {popup}
        {variant.controlled && (
          <label class="flex items-center gap-1.5 text-xs text-neutral-600">
            <input
              type="checkbox"
              checked={open}
              mix={on("change", (event) => {
                open = event.currentTarget.checked
                handle.update()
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
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(<VariantTooltip variant={variant} env={env} />)
  })
}

export { mount }
