import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createSlider,
  createSliderController,
  type SliderOptions,
} from "@ui-sdk/remix/slider"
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

  const onValueChange: SliderOptions["onValueChange"] = (next, details) => {
    if (variant.controlled) {
      setValue(next)
    }
    log.change(`${describe(next)} (${details.reason}, thumb ${details.thumb})`)
  }
  const onValueCommit: SliderOptions["onValueCommit"] = (next, details) => {
    log.commit(`${describe(next)} (${details.reason})`)
  }
  const options = () => ({
    ...props,
    ...(variant.controlled ? { value } : { defaultValue }),
    format: variant.format && formats[variant.format],
    form: variant.place === "outside" ? variant.id : undefined,
    name: props.name ?? (field ? "level" : undefined),
    controller,
    onValueChange,
    onValueCommit,
  })
  const slider = createSlider(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  function setValue(next: number | number[]) {
    value = next
    slider.instance.setOptions({ ...options(), id: slider.instance.id })
  }

  return () => {
    const control = (
      <>
        <div
          class={c.root}
          mix={[
            ...(field && count > 1 ? [field.mix.control()] : []),
            slider.mix.root(),
          ]}
        >
          <output class={c.value} mix={slider.mix.value()}>
            {variant.custom
              ? `Between ${slider.value.text}`
              : slider.value.text}
          </output>
          <div class={c.control} mix={slider.mix.control()}>
            <div class={c.track} mix={slider.mix.track()}>
              <div class={c.indicator} mix={slider.mix.indicator()} />
              {Array.from({ length: count }, (_, index) => {
                const part = { index, id: String(index) }
                return (
                  <div key={index} class={c.thumb} mix={slider.mix.thumb(part)}>
                    {variant.custom && (
                      <span class={c.bubble}>
                        {slider.thumb(part).thumbValue}
                      </span>
                    )}
                    <input
                      aria-label={thumbLabel(variant, index)}
                      mix={[
                        ...(field && count === 1 ? [field.mix.control()] : []),
                        slider.mix.thumbInput(part),
                      ]}
                    />
                  </div>
                )
              })}
            </div>
          </div>
          {slider.input.present && <input mix={slider.mix.input()} />}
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
        <div class={c.form} mix={field.mix.root()}>
          <label class={c.label} mix={field.mix.label()}>
            Level
          </label>
          {control}
          <p class={c.description} mix={field.mix.description()}>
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
