import { createRoot, on, type Handle } from "@remix-run/component"
import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { authors, type Variant } from "./variants"

function Follow(handle: Handle<{ name: string }>) {
  const tip = createTooltip(handle, {
    delay: 100,
    onPresent: () => handle.update(),
  })
  return () => (
    <div class="mt-3">
      <button class={classes.button} mix={tip.mix.trigger()}>
        Follow
      </button>
      {tip.open && (
        <div class={classes.tooltip} mix={tip.mix.content({ sideOffset: 6 })}>
          Get updates from @{handle.props.name}
        </div>
      )}
    </div>
  )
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
  let syncing = false
  const options = () => ({
    ...variant.options,
    container: env.container,
    controller: env.controller,
    ...(variant.controlled && { open }),
    onOpenChange(next: boolean, details: { reason: string }) {
      open = next
      env.log(`openChange ${next} (${details.reason})`)
      if (variant.controlled) {
        handle.update()
      }
    },
    onOpenChangeComplete(next: boolean) {
      env.log(`openChangeComplete ${next}`)
    },
  })
  const card = createHoverCard(handle, {
    ...options(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })
  const placement = { sideOffset: 8, ...variant.content, anchor: env.anchor }
  return () => {
    if (variant.controlled) {
      syncing = true
      try {
        card.instance.setOptions({ ...options(), id: card.instance.id })
      } finally {
        syncing = false
      }
    }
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
              mix={card.mix.trigger({ id: author, payload: author })}
            >
              @{author}
            </a>
          ))
        ) : (
          <a
            href={`#${variant.id}`}
            class={classes.trigger}
            mix={card.mix.trigger()}
          >
            {variant.trigger ?? `@${variant.id}`}
          </a>
        )}
        {card.content(placement).present && (
          <div
            class={classes.content(variant.animation, variant.body === "long")}
            mix={card.mix.content(placement)}
          >
            {variant.arrow !== false && (
              <div class={classes.arrow} mix={card.mix.arrow()} />
            )}
            {contentBody(
              variant,
              variant.controller
                ? String(card.content.payload ?? "nobody")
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
