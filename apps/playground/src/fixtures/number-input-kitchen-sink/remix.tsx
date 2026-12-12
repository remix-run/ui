import { createRoot, on, type Handle } from "@remix-run/component"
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
          onChange: () => handle.update(),
        })
      : undefined
  const controller = createNumberInputController()
  const options = () => ({
    ...rest,
    name: rest.name ?? (field ? "quantity" : undefined),
    ...(variant.controlled ? { value } : { defaultValue }),
    format: variant.format ? formats[variant.format] : undefined,
    form: variant.place === "outside" ? variant.id : undefined,
    controller:
      variant.controller || variant.scrub?.outside ? controller : undefined,
    onValueChange(next: number | null, details: { reason: string }) {
      value = next
      log.change(`${describe(next)} (${details.reason})`)
      if (variant.controlled) {
        handle.update()
      }
    },
    onValueCommit(next: number | null, details: { reason: string }) {
      log.commit(`${describe(next)} (${details.reason})`)
    },
  })
  const input = createNumberInput(handle, options())

  return () => {
    if (variant.controlled) {
      input.instance.setOptions({ ...options(), id: input.instance.id })
    }
    const scrub = variant.scrub
    const scrubArea = scrub && (
      <span
        class={c.scrub}
        mix={input.mix.scrubArea({
          orientation: scrub.orientation,
          pixelsPerStep: scrub.pixelsPerStep,
        })}
      >
        {scrub.orientation === "vertical" ? "↕ Drag" : "↔ Drag"}
        <span class={c.cursor} mix={input.mix.scrubAreaCursor()}>
          {scrub.orientation === "vertical" ? "↕" : "↔"}
        </span>
      </span>
    )
    let body = (
      <>
        {scrub?.outside && scrubArea}
        <div class={c.root} mix={input.mix.root()}>
          {scrub && !scrub.outside && scrubArea}
          <div class={c.group} mix={input.mix.group()}>
            <button
              class={c.step}
              aria-label="Decrease"
              mix={input.mix.decrement()}
            >
              −
            </button>
            <input
              class={c.input}
              aria-label={field ? undefined : "Amount"}
              mix={
                field
                  ? [field.mix.control(), input.mix.control()]
                  : input.mix.control()
              }
            />
            <button
              class={c.step}
              aria-label="Increase"
              mix={input.mix.increment()}
            >
              +
            </button>
          </div>
          <input mix={input.mix.hiddenInput()} />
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
      body = (
        <div class={c.form} mix={field.mix.root()}>
          <label class={c.label} mix={field.mix.label()}>
            Quantity
          </label>
          {body}
          <p class={c.description} mix={field.mix.description()}>
            How many to order.
          </p>
          {field.error.present && (
            <div class={c.error} mix={field.mix.error()}>
              {field.error.message}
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
