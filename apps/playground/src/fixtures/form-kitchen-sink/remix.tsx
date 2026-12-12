import { createRoot, on, type Handle } from "@remix-run/component"
import { createField, createFieldSet } from "@ui-sdk/remix/field"
import {
  createInput,
  createInputController,
  createInputGroup,
} from "@ui-sdk/remix/input"
import { createTextarea } from "@ui-sdk/remix/textarea"
import { classes as c, renderShell } from "./shell"
import type { Variant } from "./variants"

type Log = (text: string) => void

function Set(handle: Handle<{ variant: Variant }>) {
  const { variant } = handle.props
  const set = createFieldSet(handle, variant.options)
  const field = createField(handle, { name: "value" })
  const input = createInput(handle)
  const Legend = variant.legendAsDiv ? "div" : "legend"
  return () => {
    const fields = (
      <fieldset class={c.set} mix={set.mix.set()}>
        <Legend class={c.legend} mix={set.mix.legend()}>
          Address
        </Legend>
        <p class="text-xs" mix={set.mix.description()}>
          Where we send it.
        </p>
        <div class={c.field} mix={field.mix.root()}>
          <label class={c.label} mix={field.mix.label()}>
            Street
          </label>
          <input
            name="value"
            class={c.input}
            required
            mix={[field.mix.control(), input.mix.root({ required: true })]}
          />
        </div>
      </fieldset>
    )
    return variant.place === "disabled-fieldset" ? (
      <fieldset disabled>{fields}</fieldset>
    ) : (
      fields
    )
  }
}

function Control(handle: Handle<{ variant: Variant; log: Log }>) {
  const { variant, log } = handle.props
  const { type, required, disabled, readOnly, ...props } = variant.options ?? {}
  const field = variant.field
    ? createField(handle, {
        name: "value",
        invalid: variant.invalid ? true : undefined,
        onChange: () => handle.update(),
      })
    : undefined
  const controller = variant.controller ? createInputController() : undefined
  const group =
    variant.kind === "group"
      ? createInputGroup(handle, { onChange: () => handle.update() })
      : undefined
  const controlProps = {
    required: required === true,
    disabled: disabled === true,
    readOnly: readOnly === true,
  }
  let value = ""
  const options = () => ({
    ...props,
    ...(variant.controlled && { value }),
    controller,
    onValueChange(
      next: string,
      details: { reason: string; cancel: () => void }
    ) {
      if (variant.digitsCanceled && /\d/.test(next)) {
        return details.cancel()
      }
      if (variant.controlled) {
        value = next
        input.instance.setOptions({ ...options(), id: input.instance.id })
      }
      log(`${JSON.stringify(next)} (${details.reason})`)
    },
  })
  const input =
    variant.kind === "textarea"
      ? createTextarea(handle, options())
      : createInput(handle, options())

  return () => {
    const mix = [
      ...(field ? [field.mix.control()] : []),
      input.mix.root(controlProps),
    ]
    const native = {
      ...controlProps,
      "aria-label": field ? undefined : "Value",
      name: field ? "value" : undefined,
    }
    let control =
      variant.kind === "textarea" ? (
        <textarea class={c.textarea} {...native} mix={mix} />
      ) : (
        <input
          class={group ? c.groupInput : c.input}
          type={type === "email" ? type : undefined}
          list={undefined}
          {...native}
          mix={mix}
        />
      )
    if (group) {
      control = (
        <div class={c.group} mix={group.mix.group()}>
          {variant.prefix && <span>{variant.prefix}</span>}
          {control}
          {group.clear.present && (
            <button class={c.clear} aria-label="Clear" mix={group.mix.clear()}>
              ×
            </button>
          )}
        </div>
      )
    }

    return (
      <>
        {field ? (
          <div class={c.field} mix={field.mix.root()}>
            <label class={c.label} mix={field.mix.label()}>
              Value
            </label>
            {control}
            {field.error.present && (
              <p class={c.error} mix={field.mix.error()}>
                {variant.invalid}
              </p>
            )}
          </div>
        ) : (
          control
        )}
        {controller && (
          <div class={c.row}>
            <button
              type="button"
              class={c.button}
              mix={on("click", () => {
                controller.setValue("Grace")
              })}
            >
              Set
            </button>
            <button
              type="button"
              class={c.button}
              mix={on("click", () => {
                controller.clear()
              })}
            >
              Clear value
            </button>
          </div>
        )}
      </>
    )
  }
}

function Card(handle: Handle<{ variant: Variant; log: Log }>) {
  const { variant, log } = handle.props
  return () => {
    const form = (
      <form
        class={c.form}
        mix={on("submit", (event) => {
          event.preventDefault()
          const entries = new URLSearchParams()
          for (const [name, value] of new FormData(event.currentTarget)) {
            entries.append(name, String(value))
          }
          log(`submitted ${entries}`)
        })}
      >
        {variant.kind === "set" ? (
          <Set variant={variant} />
        ) : (
          <Control variant={variant} log={log} />
        )}
        <div class={c.row}>
          <button type="submit" class={c.button}>
            Submit
          </button>
          <button type="reset" class={c.button}>
            Reset
          </button>
        </div>
      </form>
    )
    return variant.place === "rtl" ? <div dir="rtl">{form}</div> : form
  }
}

function mount(root: HTMLElement) {
  renderShell(root, (slot, variant, log) =>
    createRoot(slot).render(<Card variant={variant} log={log} />)
  )
}

export { mount }
