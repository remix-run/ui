import { createRoot, on, type Handle } from "remix/component"
import { createSlider, createSliderController } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"
import { classes as c } from "./classes"
import { renderShell, type Log } from "./shell"
import {
  describe,
  formats,
  thumbLabel,
  thumbsOf,
  type Variant,
} from "./variants"

function Card(handle: Handle<{ variant: Variant; log: Log }>) {
  const { variant, log } = handle.props
  const { defaultValue, ...props } = variant.options ?? {}
  const controller = variant.controller ? createSliderController() : undefined
  const field =
    variant.place === "field"
      ? createField(handle, { name: "level" })
      : undefined
  const count = thumbsOf(variant)
  let value = defaultValue ?? 0

  const slider = createSlider(handle, {
    ...props,
    ...(variant.controlled ? { value } : { defaultValue }),
    format: variant.format && formats[variant.format],
    form: variant.place === "outside" ? variant.id : undefined,
    name: props.name ?? (field ? "level" : undefined),
    controller,
    onValueChange(next, details) {
      if (variant.controlled) {
        setValue(next)
      }
      log.change(
        `${describe(next)} (${details.reason}, thumb ${details.thumb})`
      )
    },
    onValueCommit(next, details) {
      log.commit(`${describe(next)} (${details.reason})`)
    },
  })

  function setValue(next: number | number[]) {
    value = next
    handle.update()
  }

  return () => {
    if (variant.controlled) {
      slider.setOptions({ value })
    }
    const sliderInput = slider.input()
    const sliderValue = slider.value()
    const control = (
      <>
        <div
          class={c.root}
          mix={[
            ...(field && count > 1 ? [field.control()] : []),
            slider.root(),
          ]}
        >
          <output class={c.value} mix={sliderValue}>
            {variant.custom
              ? `Between ${sliderValue.state.text}`
              : sliderValue.state.text}
          </output>
          <div class={c.control} mix={slider.control()}>
            <div class={c.track} mix={slider.track()}>
              <div class={c.indicator} mix={slider.indicator()} />
              {Array.from({ length: count }, (_, index) => {
                const thumb = slider.thumb({ index })
                return (
                  <div key={index} class={c.thumb} mix={thumb}>
                    {variant.custom && (
                      <span class={c.bubble}>{thumb.state.thumbValue}</span>
                    )}
                    <input
                      aria-label={thumbLabel(variant, index)}
                      mix={[
                        ...(field && count === 1 ? [field.control()] : []),
                        thumb.input(),
                      ]}
                    />
                  </div>
                )
              })}
            </div>
          </div>
          {sliderInput.present && <input mix={sliderInput} />}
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
                  if (controller) {
                    controller.setValue(preset)
                  } else {
                    setValue(preset)
                  }
                })}
              >
                Set {describe(preset)}
              </button>
            ))}
            {controller && (
              <button
                type="button"
                class={c.button}
                mix={on("click", () => {
                  controller.focus(count - 1)
                })}
              >
                Focus last thumb
              </button>
            )}
          </div>
        )}
      </>
    )
    let body = control
    if (field) {
      body = (
        <div class={c.form} mix={field.root()}>
          <label class={c.label} mix={field.label()}>
            Level
          </label>
          {control}
          <p class={c.description} mix={field.description()}>
            Where the level sits.
          </p>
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
    return variant.place === "outside" ? (
      <>
        <form id={variant.id} class={c.form}>
          {buttons}
        </form>
        {body}
      </>
    ) : (
      <form id={variant.id} class={c.form}>
        {body}
        {buttons}
      </form>
    )
  }
}

function mount(root: HTMLElement) {
  renderShell(root, "remix", (slot, variant, log) =>
    createRoot(slot).render(<Card variant={variant} log={log} />)
  )
}

export { mount }
