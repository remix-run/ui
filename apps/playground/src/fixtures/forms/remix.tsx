import { createRoot, on, type Handle } from "@remix-run/component"
import { createCheckbox, createCheckboxGroup } from "@ui-sdk/remix/checkbox"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"
import { createSwitch } from "@ui-sdk/remix/switch"
import {
  formsFixture as f,
  formsOptions,
  serialize,
} from "tests/fixtures/forms.ts"

function CheckboxControl(
  handle: Handle<{
    options: Parameters<typeof createCheckbox>[1]
    fieldMix?: ReturnType<ReturnType<typeof createField>["mix"]["control"]>
  }>
) {
  let syncing = false
  const cb = createCheckbox(handle, {
    ...handle.props.options,
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  return () => {
    const { options, fieldMix } = handle.props
    if (options && "checked" in options) {
      syncing = true
      try {
        cb.instance.setOptions({ ...options, id: cb.instance.id })
      } finally {
        syncing = false
      }
    }
    return (
      <>
        <button
          class="checkbox"
          mix={fieldMix ? [fieldMix, cb.mix.root()] : cb.mix.root()}
        >
          {cb.indicator.present ? (
            <span class="checkbox-indicator" mix={cb.mix.indicator()} />
          ) : null}
        </button>
        {cb.input.present ? <input mix={cb.mix.input()} /> : null}
      </>
    )
  }
}

function SwitchControl(
  handle: Handle<{ options: Parameters<typeof createSwitch>[1] }>
) {
  const sw = createSwitch(handle, handle.props.options)
  return () => (
    <>
      <button class="switch" mix={sw.mix.root()}>
        <span class="switch-thumb" mix={sw.mix.thumb()} />
      </button>
      {sw.input.present ? <input mix={sw.mix.input()} /> : null}
    </>
  )
}

function Fixture(handle: Handle) {
  const options = formsOptions()
  let action = ""
  let source = ""
  let submitted = ""
  let terms: boolean | "indeterminate" = false
  let shipping = false
  const all = f.toppings.items.map((item) => item.value)

  const report = (
    name: string,
    value: unknown,
    details: { cancel: () => void; source: string }
  ) => {
    if (options.cancel === name) {
      return details.cancel()
    }
    action = `${name}:${String(value)}`
    source = details.source
    handle.update()
  }

  const termsField = createField(handle, { onChange: () => handle.update() })
  const toppingsGroup = createCheckboxGroup(handle, {
    name: f.toppings.name,
    defaultValue: f.toppings.defaultValue,
    allValues: all,
    required: options.toppingsRequired,
    onChange: () => handle.update(),
    onValueChange(value, details) {
      report(f.toppings.name, value.join(","), details)
    },
  })
  const planField = createField(handle, { onChange: () => handle.update() })
  const planGroup = createRadioGroup(handle, {
    name: f.plan.name,
    required: true,
    defaultValue: options.plan,
    readOnly: options.readOnly,
    disabled: options.disabled,
    loop: options.loop,
    onChange: () => handle.update(),
    onValueChange(value, details) {
      report(f.plan.name, value, details)
    },
  })
  const emailField = createField(handle, {
    invalid: options.invalid,
    onChange: () => handle.update(),
  })
  const nicknameField = options.nickname
    ? createField(handle, { onChange: () => handle.update() })
    : undefined

  return () => {
    const termsError = termsField.error({ match: "valueMissing" })
    const planError = planField.error
    const emailError = emailField.error
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          class="form"
          id={f.formId}
          aria-label={f.formLabel}
          mix={on("submit", (event) => {
            event.preventDefault()
            submitted = serialize(event.currentTarget as HTMLFormElement)
            handle.update()
          })}
        >
          <div mix={termsField.mix.root()}>
            <div class="row">
              <CheckboxControl
                fieldMix={termsField.mix.control()}
                options={{
                  name: f.terms.name,
                  value: f.terms.value,
                  required: true,
                  readOnly: options.readOnly,
                  ...(options.controlled && { checked: terms }),
                  onCheckedChange(checked, details) {
                    report(f.terms.name, checked, details)
                    if (!details.canceled) {
                      terms = checked
                      handle.update()
                    }
                  },
                }}
              />
              <label mix={termsField.mix.label()}>{f.terms.label}</label>
            </div>
            <p mix={termsField.mix.description()}>{f.terms.description}</p>
            {termsError.present ? (
              <div
                class="field-error"
                mix={termsField.mix.error({ match: "valueMissing" })}
              >
                {f.terms.error}
              </div>
            ) : null}
          </div>

          <fieldset>
            <legend id={f.toppings.legendId}>{f.toppings.legend}</legend>
            <div
              class="form"
              aria-labelledby={f.toppings.legendId}
              mix={toppingsGroup.mix.group()}
            >
              <label>
                <CheckboxControl
                  options={{ parent: true, group: () => toppingsGroup.api }}
                />
                {f.toppings.parent}
              </label>
              {f.toppings.items.map((item) => (
                <label key={item.value}>
                  <CheckboxControl
                    options={{
                      value: item.value,
                      group: () => toppingsGroup.api,
                    }}
                  />
                  {item.label}
                </label>
              ))}
              {toppingsGroup.groupInput.present ? (
                <input mix={toppingsGroup.mix.groupInput()} />
              ) : null}
            </div>
          </fieldset>

          {f.switches.map((item) => (
            <label key={item.name}>
              <SwitchControl
                options={{
                  name: item.name,
                  defaultChecked: item.defaultChecked,
                  onCheckedChange(checked, details) {
                    report(item.name, checked, details)
                  },
                }}
              />
              {item.label}
            </label>
          ))}

          <div mix={planField.mix.root()}>
            <label mix={planField.mix.label()}>{f.plan.label}</label>
            <div
              class="form"
              mix={[planField.mix.control(), planGroup.mix.group()]}
            >
              {f.plan.items.map((item) => (
                <label key={item.value}>
                  <button
                    class="radio"
                    mix={planGroup.mix.root(item.value, {
                      disabled: item.disabled,
                    })}
                  >
                    {planGroup.indicator(item.value).present ? (
                      <span
                        class="radio-indicator"
                        mix={planGroup.mix.indicator(item.value)}
                      />
                    ) : null}
                  </button>
                  {planGroup.input(item.value, { disabled: item.disabled })
                    .present ? (
                    <input
                      mix={planGroup.mix.input(item.value, {
                        disabled: item.disabled,
                      })}
                    />
                  ) : null}
                  {item.label}
                </label>
              ))}
            </div>
            <p mix={planField.mix.description()}>{f.plan.description}</p>
            {planError.present ? (
              <div class="field-error" mix={planField.mix.error()}>
                {planError.message}
              </div>
            ) : null}
          </div>

          <div mix={emailField.mix.root()}>
            <label mix={emailField.mix.label()}>{f.email.label}</label>
            <input
              type="email"
              name={f.email.name}
              required
              mix={emailField.mix.control()}
            />
            <p mix={emailField.mix.description()}>{f.email.description}</p>
            {emailError.present ? (
              <div class="field-error" mix={emailField.mix.error()}>
                {emailError.message}
              </div>
            ) : null}
          </div>

          {nicknameField ? (
            <div mix={nicknameField.mix.root()}>
              <label mix={nicknameField.mix.label()}>{f.nickname.label}</label>
              <input
                name={f.nickname.name}
                required
                mix={nicknameField.mix.control()}
              />
            </div>
          ) : null}

          <fieldset disabled={shipping}>
            <legend>{f.shipping.legend}</legend>
            <label>
              <CheckboxControl options={{ name: f.shipping.name }} />
              {f.shipping.label}
            </label>
          </fieldset>

          <div class="row">
            <button type="submit">Save</button>
            <button type="reset">Reset</button>
          </div>
        </form>
        <label>
          <CheckboxControl
            options={{
              form: f.formId,
              name: f.newsletter.name,
              value: f.newsletter.value,
            }}
          />
          {f.newsletter.label}
        </label>
        <button
          type="button"
          mix={on("click", () => {
            shipping = !shipping
            handle.update()
          })}
        >
          Toggle shipping
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output aria-label="Last source">{source}</output>
        <output role="status" aria-label="Submitted">
          {submitted}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
