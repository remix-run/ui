import { createRoot, on, type Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createTooltip, type TooltipOptions } from "@ui-sdk/remix/tooltip"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { rows, toolbar, type Variant } from "./variants"

type Props = { variant: Variant; env: Env }

function renderContent(
  tip: ReturnType<typeof createTooltip>,
  { variant, env }: Props,
  text: string,
  shortcut?: string
) {
  const placement = { sideOffset: 6, ...variant.content, anchor: env.anchor }
  if (!tip.content(placement).present) {
    return null
  }
  return (
    <div
      class={classes.content(variant.animation)}
      mix={tip.mix.content(placement)}
    >
      {variant.arrow !== false && (
        <div class={classes.arrow} mix={tip.mix.arrow()} />
      )}
      {text}
      {shortcut && (
        <kbd class={classes.shortcut} mix={tip.mix.shortcut({ shortcut })}>
          {tip.shortcut({ shortcut }).text}
        </kbd>
      )}
    </div>
  )
}

function VariantTooltip(handle: Handle<Props>) {
  const { variant, env } = handle.props
  let open = false
  let copied = false
  let syncing = false
  const options = () =>
    ({
      ...variant.options,
      container: env.container,
      controller: env.controller,
      ...(variant.controlled && { open }),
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
    }) satisfies TooltipOptions
  const createTip = (shortcut?: string) =>
    createTooltip(handle, {
      ...options(),
      ...(shortcut && { shortcut }),
      onPresent: () => {
        if (!syncing) {
          handle.update()
        }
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
        onPresent: () => {
          if (!syncing) {
            handle.update()
          }
        },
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
      syncing = true
      try {
        tip.instance.setOptions({ ...options(), id: tip.instance.id })
      } finally {
        syncing = false
      }
    }
    const shortcut = variant.partShortcut ?? variant.options?.shortcut
    if (variant.compose === "toolbar") {
      return (
        <div role="toolbar" aria-label="Formatting" class={classes.toolbar}>
          {toolbarTips.map(({ text, icon, shortcut, tip }) => (
            <div key={text}>
              <button class={classes.toolbarButton} mix={tip.mix.trigger()}>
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
              mix={tip.mix.trigger({ id: row, payload: row })}
            >
              {row}
            </button>
          ))}
          {renderContent(
            tip,
            handle.props,
            `Open ${tip.content.payload ?? "nothing"}`,
            shortcut
          )}
        </div>
      )
    }

    const inside = variant.compose === "in-popover"
    const text = copied ? "Copied" : (variant.text ?? variant.title)
    const popup = popover?.content.present && (
      <div class={classes.popover} mix={popover.mix.content({ sideOffset: 8 })}>
        <h2 class={classes.popoverTitle} mix={popover.mix.title()}>
          {inside ? "Formatting" : "Profile settings"}
        </h2>
        <div class="flex gap-2">
          {inside && (
            <button class={classes.button} mix={tip.mix.trigger()}>
              Help
            </button>
          )}
          {inside &&
            renderContent(tip, handle.props, "Opens the help center", shortcut)}
          <button class={classes.button} mix={popover.mix.close()}>
            Close
          </button>
        </div>
      </div>
    )
    if (inside && popover) {
      return (
        <>
          <button class={classes.trigger} mix={popover.mix.trigger()}>
            {variant.trigger}
          </button>
          {popup}
        </>
      )
    }

    return (
      <div class="flex items-center gap-3">
        {variant.compose === "link" ? (
          <a href="#docs" class={classes.link} mix={[tip.mix.trigger(), press]}>
            {variant.trigger}
          </a>
        ) : (
          <button
            class={variant.icon ? classes.iconTrigger : classes.trigger}
            aria-label={variant.label}
            aria-disabled={variant.ariaDisabled || undefined}
            mix={
              popover
                ? [tip.mix.trigger(), popover.mix.trigger()]
                : [tip.mix.trigger(), press]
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
