import { createRoot, on, type Handle } from "remix/component"
import { createAccordion } from "@ui-sdk/remix/accordion"
import * as classes from "./classes"
import { itemsOf, kitchenSink, type Env } from "./shell"
import type { Variant } from "./variants"

function Grow(handle: Handle) {
  let lines = 1
  return () => (
    <div class="flex flex-col gap-1">
      {Array.from({ length: lines }, (_, index) => (
        <p key={index}>Line {index + 1}</p>
      ))}
      <button
        class={`${classes.button} self-start`}
        mix={on("click", () => {
          lines++
          handle.update()
        })}
      >
        Add a line
      </button>
    </div>
  )
}

function Nested(handle: Handle<{ env: Env; path: string; depth?: number }>) {
  const accordion = createAccordion(handle, {
    multiple: Boolean(handle.props.depth),
  })
  return () => {
    const { env, path, depth } = handle.props
    const labels = depth ? ["One", "Two"] : ["Nested one", "Nested two"]
    return (
      <div class={classes.root} mix={accordion.root()}>
        {labels.map((label) => {
          const item = accordion.item(label, {
            onOpenChange: (open) =>
              env.log(`${path}/${label} openChange ${open}`),
            onOpenChangeComplete: (open) =>
              env.log(`${path}/${label} openChangeComplete ${open}`),
          })
          const panel = item.panel()
          return (
            <div key={label} mix={item}>
              <h3 class={classes.header} mix={item.header()}>
                <button class={classes.trigger} mix={item.trigger()}>
                  {depth ? `Level ${depth}, ${label.toLowerCase()}` : label}
                </button>
              </h3>
              {panel.present && (
                <div class={classes.panel()} mix={panel}>
                  <div class={classes.inner}>
                    {depth === 1 ? (
                      <Nested env={env} path={`${path}/${label}`} depth={2} />
                    ) : (
                      `Inside ${depth ? `${path}/${label}` : label.toLowerCase()}.`
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    )
  }
}

function panelBody(variant: Variant, content: string, env: Env) {
  switch (variant.body) {
    case "long":
      return Array.from({ length: 20 }, (_, index) => (
        <p key={index}>Line {index + 1}</p>
      ))
    case "form":
      return (
        <label class="flex flex-col">
          {content}
          <input class={classes.input} defaultValue="Ada" aria-label="Name" />
        </label>
      )
    case "nested":
      return <Nested env={env} path="b" />
    case "nested-deep":
      return <Nested env={env} path="b" depth={1} />
    case "grow":
      return <Grow />
    default:
      return content
  }
}

function VariantAccordion(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  let list = itemsOf(variant)
  let value = variant.options?.defaultValue ?? []
  const accordion = createAccordion(handle, {
    ...variant.options,
    controller: env.controller,
    ...(variant.controlled && { value }),
    onValueChange(next, details) {
      if (variant.cancel && next.includes(variant.cancel)) {
        details.cancel()
        env.log(`valueChange ${JSON.stringify(next)} canceled`)
        return
      }
      value = next
      env.log(`valueChange ${JSON.stringify(next)} (${details.reason})`)
      if (variant.controlled) {
        handle.update()
      }
    },
  })

  return () => {
    if (variant.controlled) {
      accordion.setOptions({ value })
    }
    return (
      <div class="flex flex-col gap-2">
        <div class={classes.root} mix={accordion.root()}>
          {list.map((item, index) => {
            const entry = accordion.item(item.value, {
              disabled: variant.disabledItems?.includes(item.value),
              onOpenChange(open, details) {
                if (variant.itemCancel === item.value) {
                  details.cancel()
                }
                env.log(
                  `${item.value} openChange ${open}${details.canceled ? " canceled" : ""}`
                )
              },
              onOpenChangeComplete: (open) =>
                env.log(`${item.value} openChangeComplete ${open}`),
            })
            const trigger = entry.trigger({
              disabled: variant.disabledTriggers?.includes(item.value),
            })
            const panel = entry.panel(index === 1 ? variant.panel : undefined)
            return (
              <div key={item.value} class={classes.item} mix={entry}>
                <h3 class={classes.header} mix={entry.header()}>
                  <button class={classes.trigger} mix={trigger}>
                    {item.label}
                    {variant.index && (
                      <span class={classes.index}>#{trigger.state.index}</span>
                    )}
                    <span aria-hidden="true" class={classes.chevron}>
                      ▾
                    </span>
                  </button>
                </h3>
                {panel.present && (
                  <div class={classes.panel(variant.animation)} mix={panel}>
                    <div class={classes.inner}>
                      {index === 1
                        ? panelBody(variant, item.content, env)
                        : item.content}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        {variant.index && (
          <button
            class={`${classes.button} self-start`}
            mix={on("click", () => {
              list = [...list].reverse()
              handle.update()
            })}
          >
            Reverse items
          </button>
        )}
        {variant.controlled && (
          <div class="flex items-center gap-2 text-xs">
            <code class="text-neutral-500">{JSON.stringify(value)}</code>
            <button
              class="rounded border border-neutral-200 px-2 py-1"
              mix={on("click", () => {
                value = []
                handle.update()
              })}
            >
              Collapse all
            </button>
            <button
              class="rounded border border-neutral-200 px-2 py-1"
              mix={on("click", () => {
                value = list.map((item) => item.value)
                handle.update()
              })}
            >
              Expand all
            </button>
          </div>
        )}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(<VariantAccordion variant={variant} env={env} />)
  })
}

export { mount }
