import { createRoot, on, type Handle } from "remix/component"
import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { authors, type Variant } from "./variants"

function Follow(handle: Handle<{ name: string }>) {
  const tip = createTooltip(handle, {
    delay: 100,
  })
  return () => {
    const tipContent = tip.content({ sideOffset: 6 })
    return (
      <div class="mt-3">
        <button class={classes.button} mix={tip.trigger()}>
          Follow
        </button>
        {tipContent.present && (
          <div class={classes.tooltip} mix={tipContent}>
            Get updates from @{handle.props.name}
          </div>
        )}
      </div>
    )
  }
}

function contentBody(variant: Variant, name: string) {
  const heading = (
    <div class="flex items-center gap-3">
      <div class={classes.avatar} aria-hidden="true">
        {name.slice(0, 1).toUpperCase()}
      </div>
      <div>
        <div class={classes.name}>{name}</div>
        <div class={classes.handle}>@{name}</div>
      </div>
    </div>
  )
  return (
    <>
      {heading}
      {variant.body === "long" ? (
        Array.from({ length: 30 }, (_, index) => (
          <p key={index}>Line {index + 1}</p>
        ))
      ) : (
        <p class={classes.bio}>
          {variant.note ?? "Writes about headless components."}
        </p>
      )}
      {variant.body === "tooltip" && <Follow name={name} />}
      {variant.body !== "text" &&
        variant.body !== "long" &&
        variant.body !== "tooltip" && (
          <div class="mt-3 flex items-center gap-3">
            <a href={`#${name}`} class={classes.link}>
              View profile
            </a>
            <button class={classes.button}>Follow</button>
          </div>
        )}
    </>
  )
}

function VariantHoverCard(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  let open = false
  const card = createHoverCard(handle, {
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
      env.log(`openChangeComplete ${next}`)
    },
  })
  const placement = { sideOffset: 8, ...variant.content, anchor: env.anchor }
  return () => {
    if (variant.controlled) {
      card.setOptions({ open })
    }
    const cardContent = card.content(placement)
    return (
      <div
        class={variant.controller ? "flex gap-3" : "flex items-center gap-3"}
      >
        {variant.controller ? (
          authors.map((author) => (
            <a
              key={author}
              href={`#${author}`}
              class={classes.trigger}
              mix={card.trigger({ id: author, payload: author })}
            >
              @{author}
            </a>
          ))
        ) : (
          <a
            href={`#${variant.id}`}
            class={classes.trigger}
            mix={card.trigger()}
          >
            {variant.trigger ?? `@${variant.id}`}
          </a>
        )}
        {cardContent.present && (
          <div
            class={classes.content(variant.animation, variant.body === "long")}
            mix={cardContent}
          >
            {variant.arrow !== false && (
              <div class={classes.arrow} mix={card.arrow()} />
            )}
            {contentBody(
              variant,
              variant.controller
                ? String(cardContent.state.payload ?? "nobody")
                : variant.id
            )}
          </div>
        )}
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
    createRoot(slot).render(<VariantHoverCard variant={variant} env={env} />)
  })
}

export { mount }
