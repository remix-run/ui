import { createRoot, on, type Handle } from "remix/component"
import {
  createCheckbox,
  createCheckboxController,
  createCheckboxGroup,
} from "@ui-sdk/remix/checkbox"
import { createField } from "@ui-sdk/remix/field"
import {
  createRadioGroup,
  createRadioGroupController,
} from "@ui-sdk/remix/radio"
import { createSwitch } from "@ui-sdk/remix/switch"
import { classes as c, renderShell } from "./shell"
import type { Variant } from "./variants"

type Props = {
  variant: Variant
  log: (text: string) => void
  field?: ReturnType<typeof createField>
}

function indicatorClass(variant: Variant, radio = false) {
  return `${radio ? c.dot : c.indicator} ${variant.indicator === "animated" ? c.animated : ""} ${variant.indicator === "kept" ? c.kept : ""}`
}

function CheckboxControl(
  handle: Handle<
    Props & {
      group?: ReturnType<typeof createCheckboxGroup>
      item?: string
      disabled?: boolean
      parent?: boolean
      label: string
    }
  >
) {
  const { variant, log, field, group, item, disabled, parent, label } =
    handle.props
  const controller = variant.controller ? createCheckboxController() : undefined
  let checked: boolean | "indeterminate" = false
  const checkbox = createCheckbox(handle, {
    ...(!group && variant.options),
    ...(group && { group: () => group.api, value: item, disabled, parent }),
    ...(variant.controlled && !group && { checked }),
    controller,
    form: variant.place === "outside" ? variant.id : undefined,
    onCheckedChange(next, details) {
      if (!group) {
        checked = next
        log(`${JSON.stringify(next)} (${details.reason})`)
        handle.update()
      }
    },
  })
  const indicator = { keepMounted: variant.indicator === "kept" }
  return () => {
    if (variant.controlled && !group) {
      checkbox.setOptions({ checked })
    }
    const checkboxInput = checkbox.input()
    const checkboxIndicator = checkbox.indicator(indicator)
    return (
      <>
        <label class={c.row}>
          <button
            class={c.box}
            mix={field ? [field.control(), checkbox.root()] : checkbox.root()}
          >
            {checkboxIndicator.present && (
              <span class={indicatorClass(variant)} mix={checkboxIndicator} />
            )}
          </button>
          {checkboxInput.present && <input mix={checkboxInput} />}
          {label}
        </label>
        {variant.controlled && !group && (
          <span>checked: {String(checked)}</span>
        )}
        {controller && (
          <button
            type="button"
            class={c.button}
            mix={on("click", () => {
              controller.toggle()
            })}
          >
            Toggle from outside
          </button>
        )}
      </>
    )
  }
}

function SwitchControl(handle: Handle<Props>) {
  const { variant, log, field } = handle.props
  let checked = false
  const control = createSwitch(handle, {
    ...variant.options,
    ...(variant.controlled && { checked }),
    onCheckedChange(next, details) {
      checked = next
      log(`${JSON.stringify(next)} (${details.reason})`)
      if (variant.controlled) {
        handle.update()
      }
    },
  })
  return () => {
    if (variant.controlled) {
      control.setOptions({ checked })
    }
    const controlInput = control.input()
    return (
      <label class={c.row}>
        <button
          class={c.track}
          mix={field ? [field.control(), control.root()] : control.root()}
        >
          <span class={c.thumb} mix={control.thumb()} />
        </button>
        {controlInput.present && <input mix={controlInput} />}
        Wi-Fi
      </label>
    )
  }
}

function RadioControl(handle: Handle<Props>) {
  const { variant, log, field } = handle.props
  const controller = variant.controller
    ? createRadioGroupController()
    : undefined
  let value: string | null = null
  const radio = createRadioGroup(handle, {
    ...variant.options,
    ...(variant.controlled && { value }),
    controller,
    onValueChange(next, details) {
      value = next
      log(`${JSON.stringify(next)} (${details.reason})`)
      if (variant.controlled) {
        handle.update()
      }
    },
  })
  const indicator = { keepMounted: variant.indicator === "kept" }
  return () => {
    if (variant.controlled) {
      radio.setOptions({ value })
    }
    return (
      <>
        <div
          class={c.form}
          aria-label={field ? undefined : "Plan"}
          mix={field ? [field.control(), radio.group()] : radio.group()}
        >
          {variant.items?.map(([item, label, disabled]) => {
            const radioIndicator = radio.indicator(item, indicator)
            const radioInput = radio.input(item, { disabled })
            return (
              <label key={item} class={c.row}>
                <button class={c.radio} mix={radio.root(item, { disabled })}>
                  {radioIndicator.present && (
                    <span
                      class={indicatorClass(variant, true)}
                      mix={radioIndicator}
                    />
                  )}
                </button>
                {radioInput.present && <input mix={radioInput} />}
                {label}
              </label>
            )
          })}
        </div>
        {variant.controlled && <span>value: {String(value)}</span>}
        {controller && (
          <button
            type="button"
            class={c.button}
            mix={on("click", () => {
              controller.setValue("enterprise")
            })}
          >
            Choose Enterprise
          </button>
        )}
      </>
    )
  }
}

function CheckboxGroupControl(handle: Handle<Props>) {
  const { variant, log, field } = handle.props
  let value: string[] = []
  const group = createCheckboxGroup(handle, {
    ...variant.options,
    ...(variant.controlled && { value }),
    onValueChange(next, details) {
      value = next
      log(`${JSON.stringify(next)} (${details.reason})`)
      if (variant.controlled) {
        handle.update()
      }
    },
  })
  return () => {
    if (variant.controlled) {
      group.setOptions({ value })
    }
    const groupGroupInput = group.groupInput()
    return (
      <>
        <div
          class={c.form}
          aria-label={field ? undefined : "Toppings"}
          mix={field ? [field.control(), group.group()] : group.group()}
        >
          {variant.parent && (
            <CheckboxControl
              variant={variant}
              log={log}
              group={group}
              parent
              label="All"
            />
          )}
          {variant.items?.map(([item, label, disabled]) => (
            <CheckboxControl
              key={item}
              variant={variant}
              log={log}
              group={group}
              item={item}
              label={label}
              disabled={disabled}
            />
          ))}
          {groupGroupInput.present && <input mix={groupGroupInput} />}
        </div>
        {variant.controlled && <span>value: {value.join(", ")}</span>}
      </>
    )
  }
}

function Card(handle: Handle<Props>) {
  const { variant, log } = handle.props
  const field = variant.field ? createField(handle, variant.field) : undefined
  return () => {
    let body =
      variant.kind === "checkbox" ? (
        <CheckboxControl
          variant={variant}
          log={log}
          field={field}
          label="Accept"
        />
      ) : variant.kind === "switch" ? (
        <SwitchControl variant={variant} log={log} field={field} />
      ) : variant.kind === "radio" ? (
        <RadioControl variant={variant} log={log} field={field} />
      ) : variant.kind === "checkbox-group" ? (
        <CheckboxGroupControl variant={variant} log={log} field={field} />
      ) : (
        <input
          class={c.input}
          type="email"
          name="email"
          required
          mix={field?.control()}
        />
      )
    if (field) {
      const error = field.error()
      body = (
        <div class={c.form} mix={field.root()}>
          <label mix={field.label()}>Label</label>
          {body}
          <p class={c.description} mix={field.description()}>
            Description
          </p>
          {error?.present && (
            <div class={c.error} mix={error}>
              {error.state.message}
            </div>
          )}
        </div>
      )
    }
    if (variant.place === "fieldset") {
      body = <fieldset disabled>{body}</fieldset>
    } else if (variant.place === "rtl") {
      body = <div dir="rtl">{body}</div>
    }
    return (
      <>
        <form id={variant.id} class={c.form}>
          {variant.place !== "outside" && body}
          <div class={c.row}>
            <button class={c.button}>Submit</button>
            <button type="reset" class={c.button}>
              Reset
            </button>
          </div>
        </form>
        {variant.place === "outside" && body}
      </>
    )
  }
}

function mount(root: HTMLElement) {
  renderShell(root, (slot, variant, log) => {
    createRoot(slot).render(<Card variant={variant} log={log} />)
  })
}

export { mount }
