import { createRoot, on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createNumberInput,
  createNumberInputController,
  type NumberInputOptions,
} from "@ui-sdk/remix/number-input"
import { classes as c } from "./classes"
import { renderShell, type Log } from "./shell"
import { describe, formats, type Variant } from "./variants"

function Card(handle: Handle<{ variant: Variant; log: Log }>) {
  const { variant, log } = handle.props
  const { defaultValue, ...rest } = (variant.options ??
    {}) as NumberInputOptions
  let value = defaultValue ?? null
  const field =
    variant.place === "field"
      ? createField(handle, {
          name: "quantity",
        })
      : undefined
  const controller = createNumberInputController()
  const input = createNumberInput(handle, {
    ...rest,
    name: rest.name ?? (field ? "quantity" : undefined),
    ...(variant.controlled ? { value } : { defaultValue }),
    format: variant.format ? formats[variant.format] : undefined,
    form: variant.place === "outside" ? variant.id : undefined,
    controller:
      variant.controller || variant.scrub?.outside ? controller : undefined,
    onValueChange(next, details) {
      value = next
      log.change(`${describe(next)} (${details.reason})`)
      if (variant.controlled) {
        handle.update()
      }
    },
    onValueCommit(next, details) {
      log.commit(`${describe(next)} (${details.reason})`)
    },
  })

  return () => {
    if (variant.controlled) {
      input.setOptions({ value })
    }
    const scrub = variant.scrub
    const scrubArea = scrub && (
      <span
        class={c.scrub}
        mix={input.scrubArea({
          orientation: scrub.orientation,
          pixelsPerStep: scrub.pixelsPerStep,
        })}
      >
        {scrub.orientation === "vertical" ? "↕ Drag" : "↔ Drag"}
        <span class={c.cursor} mix={input.scrubAreaCursor()}>
          {scrub.orientation === "vertical" ? "↕" : "↔"}
        </span>
      </span>
    )
    let body = (
      <>
        {scrub?.outside && scrubArea}
        <div class={c.root} mix={input.root()}>
          {scrub && !scrub.outside && scrubArea}
          <div class={c.group} mix={input.group()}>
            <button
              class={c.step}
              aria-label="Decrease"
              mix={input.decrement()}
            >
              −
            </button>
            <input
              class={c.input}
              aria-label={field ? undefined : "Amount"}
              mix={field ? [field.control(), input.control()] : input.control()}
            />
            <button
              class={c.step}
              aria-label="Increase"
              mix={input.increment()}
            >
              +
            </button>
          </div>
          <input mix={input.hiddenInput()} />
        </div>
        {variant.controlled && (
          <span class={c.description}>value: {describe(value)}</span>
        )}
        {variant.presets && (
          <div class={c.row}>
            {variant.presets.map((preset) => (
              <button
                key={describe(preset)}
                type="button"
                class={c.button}
                mix={on("click", () => {
                  if (variant.controller) {
                    controller.setValue(preset)
                  } else {
                    value = preset
                    handle.update()
                  }
                })}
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
                    controller.decrement()
                  })}
                >
                  Decrement
                </button>
                <button
                  type="button"
                  class={c.button}
                  mix={on("click", () => {
                    controller.increment({ large: true })
                  })}
                >
                  Increment large
                </button>
                <button
                  type="button"
                  class={c.button}
                  mix={on("click", () => controller.focus())}
                >
                  Focus
                </button>
              </>
            )}
          </div>
        )}
      </>
    )
    if (field) {
      const error = field.error()
      body = (
        <div class={c.form} mix={field.root()}>
          <label class={c.label} mix={field.label()}>
            Quantity
          </label>
          {body}
          <p class={c.description} mix={field.description()}>
            How many to order.
          </p>
          {error?.present && (
            <div class={c.error} mix={error}>
              {error.state.message}
            </div>
          )}
        </div>
      )
    } else if (variant.place === "fieldset") {
      body = <fieldset disabled>{body}</fieldset>
    } else if (variant.place === "rtl") {
      body = <div dir="rtl">{body}</div>
    } else if (variant.place === "transformed") {
      body = <div class={c.transformed}>{body}</div>
    }
    const buttons = (
      <div class={c.row}>
        <button class={c.button}>Save</button>
        <button type="reset" class={c.button}>
          Reset
        </button>
      </div>
    )
    return (
      <>
        <form id={variant.id} class={c.form}>
          {variant.place !== "outside" && body}
          {buttons}
        </form>
        {variant.place === "outside" && body}
      </>
    )
  }
}

function mount(root: HTMLElement) {
  renderShell(root, "remix", (slot, variant, log) => {
    createRoot(slot).render(<Card variant={variant} log={log} />)
  })
}

export { mount }
