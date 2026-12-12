import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createCheckbox,
  createCheckboxController,
  createCheckboxGroup,
  type CheckboxOptions,
  type CheckboxGroupOptions,
} from "@ui-sdk/remix/checkbox"
import { createField } from "@ui-sdk/remix/field"
import {
  createRadioGroup,
  createRadioGroupController,
  type RadioGroupOptions,
} from "@ui-sdk/remix/radio"
import { createSwitch, type SwitchOptions } from "@ui-sdk/remix/switch"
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
  const options = () =>
    ({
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
    }) satisfies CheckboxOptions
  let syncing = false
  const checkbox = createCheckbox(handle, {
    ...options(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })
  const indicator = { keepMounted: variant.indicator === "kept" }
  return () => {
    if (variant.controlled && !group) {
      syncing = true
      try {
        checkbox.instance.setOptions({ ...options(), id: checkbox.instance.id })
      } finally {
        syncing = false
      }
    }
    return (
      <>
        <label class={c.row}>
          <button
            class={c.box}
            mix={
              field
                ? [field.mix.control(), checkbox.mix.root()]
                : checkbox.mix.root()
            }
          >
            {checkbox.indicator(indicator).present && (
              <span
                class={indicatorClass(variant)}
                mix={checkbox.mix.indicator(indicator)}
              />
            )}
          </button>
          {checkbox.input.present && <input mix={checkbox.mix.input()} />}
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
  const options = () =>
    ({
      ...variant.options,
      ...(variant.controlled && { checked }),
      onCheckedChange(next, details) {
        checked = next
        log(`${JSON.stringify(next)} (${details.reason})`)
        if (variant.controlled) {
          handle.update()
        }
      },
    }) satisfies SwitchOptions
  const control = createSwitch(handle, options())
  return () => {
    if (variant.controlled) {
      control.instance.setOptions({ ...options(), id: control.instance.id })
    }
    return (
      <label class={c.row}>
        <button
          class={c.track}
          mix={
            field
              ? [field.mix.control(), control.mix.root()]
              : control.mix.root()
          }
        >
          <span class={c.thumb} mix={control.mix.thumb()} />
        </button>
        {control.input.present && <input mix={control.mix.input()} />}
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
  const options = () =>
    ({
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
    }) satisfies RadioGroupOptions
  let syncing = false
  const radio = createRadioGroup(handle, {
    ...options(),
    onPresent: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })
  const indicator = { keepMounted: variant.indicator === "kept" }
  return () => {
    if (variant.controlled) {
      syncing = true
      try {
        radio.instance.setOptions({ ...options(), id: radio.instance.id })
      } finally {
        syncing = false
      }
    }
    return (
      <>
        <div
          class={c.form}
          aria-label={field ? undefined : "Plan"}
          mix={
            field ? [field.mix.control(), radio.mix.group()] : radio.mix.group()
          }
        >
          {variant.items?.map(([item, label, disabled]) => (
            <label key={item} class={c.row}>
              <button class={c.radio} mix={radio.mix.root(item, { disabled })}>
                {radio.indicator(item, indicator).present && (
                  <span
                    class={indicatorClass(variant, true)}
                    mix={radio.mix.indicator(item, indicator)}
                  />
                )}
              </button>
              {radio.input(item, { disabled }).present && (
                <input mix={radio.mix.input(item, { disabled })} />
              )}
              {label}
            </label>
          ))}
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
  const options = () =>
    ({
      ...variant.options,
      ...(variant.controlled && { value }),
      onValueChange(next, details) {
        value = next
        log(`${JSON.stringify(next)} (${details.reason})`)
        if (variant.controlled) {
          handle.update()
        }
      },
    }) satisfies CheckboxGroupOptions
  let syncing = false
  const group = createCheckboxGroup(handle, {
    ...options(),
    onPresent: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })
  return () => {
    if (variant.controlled) {
      syncing = true
      try {
        group.instance.setOptions({ ...options(), id: group.instance.id })
      } finally {
        syncing = false
      }
    }
    return (
      <>
        <div
          class={c.form}
          aria-label={field ? undefined : "Toppings"}
          mix={
            field ? [field.mix.control(), group.mix.group()] : group.mix.group()
          }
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
          {group.groupInput.present && <input mix={group.mix.groupInput()} />}
        </div>
        {variant.controlled && <span>value: {value.join(", ")}</span>}
      </>
    )
  }
}

function Card(handle: Handle<Props>) {
  const { variant, log } = handle.props
  const field = variant.field
    ? createField(handle, { ...variant.field, onChange: () => handle.update() })
    : undefined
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
          mix={field?.mix.control()}
        />
      )
    if (field) {
      body = (
        <div class={c.form} mix={field.mix.root()}>
          <label mix={field.mix.label()}>Label</label>
          {body}
          <p class={c.description} mix={field.mix.description()}>
            Description
          </p>
          {field.error.present && (
            <div class={c.error} mix={field.mix.error()}>
              {field.error.message}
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
