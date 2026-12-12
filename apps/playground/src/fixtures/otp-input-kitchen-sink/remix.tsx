import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createOtpInput,
  createOTPInputController,
} from "@ui-sdk/remix/otp-input"
import * as classes from "./classes"
import { formData, kitchenSink, type Env } from "./shell"
import {
  groupStarts,
  maxLengthOf,
  patterns,
  presets,
  type Variant,
} from "./variants"

function OtpInput(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const { defaultValue, ...props } = variant.options ?? {}
  const controller = variant.controller ? createOTPInputController() : undefined
  const starts = groupStarts(variant)
  let value = defaultValue ?? ""
  let invalid = Boolean(variant.invalid)
  const options = () => ({
    ...props,
    ...(variant.controlled ? { value } : { defaultValue }),
    maxLength: maxLengthOf(variant),
    pattern: variant.pattern && patterns[variant.pattern],
    controller,
    debug: variant.debug,
    onValueChange(
      next: string,
      details: { cancel: () => void; reason: string }
    ) {
      if (variant.cancel && next.includes(variant.cancel)) {
        return details.cancel()
      }
      env.log(`valueChange "${next}" (${details.reason})`)
      if (variant.controlled) {
        setValue(variant.controlled === "uppercase" ? next.toUpperCase() : next)
      }
      if (variant.verify) {
        invalid = false
        handle.update()
      }
    },
    onValueCommit(next: string) {
      env.log(`complete "${next}"`)
      if (variant.verify) {
        invalid = next !== variant.verify
        handle.update()
      }
    },
  })
  const otp = createOtpInput(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  function setValue(next: string) {
    value = next
    otp.instance.setOptions({ ...options(), id: otp.instance.id })
  }

  if (controller) {
    env.controls([
      ["setValue(123456)", () => controller.setValue("123456")],
      ["clear()", () => controller.clear()],
      ["focus()", () => controller.focus()],
      ["getValue()", () => controller.getValue()],
    ])
  } else if (variant.controlled) {
    env.controls(
      presets[variant.controlled].map(([label, next]) => [
        label,
        () => setValue(next),
      ])
    )
  }

  return () => {
    const control = (
      <div class={classes.root} mix={otp.mix.root()}>
        {variant.groups.flatMap((size, group) => [
          group > 0 && (
            <span
              key={`separator-${group}`}
              class={classes.separator}
              mix={otp.mix.separator()}
            >
              -
            </span>
          ),
          <div key={group} class={classes.group} mix={otp.mix.group()}>
            {Array.from({ length: size }, (_, offset) => {
              const index = starts[group] + offset
              const slot = otp.slot({ index })
              return (
                <span
                  key={index}
                  class={classes.slot}
                  mix={otp.mix.slot({ index })}
                >
                  {variant.masked && slot.char ? "•" : slot.char}
                </span>
              )
            })}
          </div>,
        ])}
        <input
          aria-label="Verification code"
          aria-invalid={
            variant.verify || variant.invalid
              ? invalid
                ? "true"
                : "false"
              : undefined
          }
          mix={otp.mix.control()}
        />
      </div>
    )
    if (variant.place === "fieldset") {
      return <fieldset disabled>{control}</fieldset>
    }
    if (!variant.form) {
      return control
    }
    return (
      <form
        class={classes.form}
        mix={[
          on("submit", (event) => {
            event.preventDefault()
            env.log(`submit ${formData(event.currentTarget)}`)
          }),
          on("reset", () => {
            env.log("reset")
          }),
          on(
            "invalid",
            (event) => {
              if (event.target instanceof HTMLInputElement) {
                env.log(`invalid: ${event.target.validationMessage}`)
              }
            },
            true
          ),
        ]}
      >
        {control}
        <div class={classes.row}>
          <button class={classes.button}>Submit</button>
          <button type="reset" class={classes.button}>
            Reset
          </button>
        </div>
      </form>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<OtpInput variant={variant} env={env} />)
  )
}

export { mount }
