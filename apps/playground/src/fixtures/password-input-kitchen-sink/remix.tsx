import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createPasswordInput,
  createPasswordInputController,
} from "@ui-sdk/remix/password-input"
import { createField } from "@ui-sdk/remix/field"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import type { Variant } from "./variants"

function eye() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      class="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function Password(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const { fieldDisabled, ...props } = variant.options ?? {}
  const field = variant.field
    ? createField(handle, { disabled: Boolean(fieldDisabled) })
    : undefined
  const controller = variant.controller
    ? createPasswordInputController()
    : undefined
  let visible = false
  const options = () => ({
    ...props,
    ...(variant.controlled && { visible }),
    controller,
    onValueChange(value: string, details: { reason: string }) {
      env.log(`valueChange "${value}" (${details.reason})`)
    },
    onVisibleChange(
      next: boolean,
      details: { cancel: () => void; reason: string; source?: string }
    ) {
      if (variant.cancel) {
        return details.cancel()
      }
      if (variant.controlled) {
        visible = next
        password.instance.setOptions({ ...options(), id: password.instance.id })
      }
      env.log(`visibleChange ${next} (${details.reason}, ${details.source})`)
    },
  })
  const password = createPasswordInput(handle, options())

  if (controller) {
    env.controls([
      ["toggleVisible()", () => controller.toggleVisible()],
      ["setVisible(true)", () => controller.setVisible(true)],
      ["isVisible()", () => controller.isVisible()],
      ['setValue("hunter22")', () => controller.setValue("hunter22")],
      ["getValue()", () => controller.getValue()],
      ["clear()", () => controller.clear()],
      ["focus()", () => controller.focus()],
    ])
  }

  return () => {
    const input = (
      <div class={classes.root} mix={password.mix.root()}>
        <input
          class={classes.input}
          aria-label={field ? undefined : "Password"}
          mix={[
            ...(field ? [field.mix.control()] : []),
            password.mix.control(),
          ]}
        />
        {variant.render === "span" ? (
          <span
            class={classes.toggle}
            aria-label="Show password"
            mix={password.mix.toggle()}
          >
            {eye()}
          </span>
        ) : (
          <button
            class={classes.toggle}
            aria-label="Show password"
            mix={password.mix.toggle()}
          >
            {eye()}
          </button>
        )}
      </div>
    )
    if (field) {
      return (
        <div class="flex flex-col gap-1.5" mix={field.mix.root()}>
          <label class={classes.label} mix={field.mix.label()}>
            Password
          </label>
          {input}
          <p class={classes.description} mix={field.mix.description()}>
            At least 8 characters.
          </p>
        </div>
      )
    }
    if (variant.form) {
      return (
        <form
          class="flex flex-col items-start gap-2"
          mix={[
            on("submit", (event) => {
              event.preventDefault()
              env.log(
                `submit password=${JSON.stringify(new FormData(event.currentTarget).get("password"))}`
              )
            }),
            on("reset", () => {
              env.log("reset")
            }),
          ]}
        >
          {input}
          <div class="flex gap-2">
            <button class={classes.button}>Submit</button>
            <button type="reset" class={classes.control}>
              Reset
            </button>
          </div>
        </form>
      )
    }
    return variant.id === "caps-lock" ? (
      <div class="group flex flex-col gap-1">
        {input}
        <p class={classes.capsLock}>Caps Lock is on</p>
      </div>
    ) : (
      input
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Password variant={variant} env={env} />)
  )
}

export { mount }
