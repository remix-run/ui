import { createRoot, on, type Handle } from "remix/component"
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
    fieldMix?: ReturnType<ReturnType<typeof createField>["control"]>
  }>
) {
  const cb = createCheckbox(handle, handle.props.options ?? {})

  return () => {
    cb.setOptions(handle.props.options ?? {})
    const { fieldMix } = handle.props
    const cbInput = cb.input()
    const cbIndicator = cb.indicator()
    return (
      <>
        <button
          class="checkbox"
          mix={fieldMix ? [fieldMix, cb.root()] : cb.root()}
        >
          {cbIndicator.present ? (
            <span class="checkbox-indicator" mix={cbIndicator} />
          ) : null}
        </button>
        {cbInput.present ? <input mix={cbInput} /> : null}
      </>
    )
  }
}

function SwitchControl(
  handle: Handle<{ options: Parameters<typeof createSwitch>[1] }>
) {
  const sw = createSwitch(handle, handle.props.options)
  return () => {
    const swInput = sw.input()
    return (
      <>
        <button class="switch" mix={sw.root()}>
          <span class="switch-thumb" mix={sw.thumb()} />
        </button>
        {swInput.present ? <input mix={swInput} /> : null}
      </>
    )
  }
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

  const termsField = createField(handle)
  const toppingsGroup = createCheckboxGroup(handle, {
    name: f.toppings.name,
    defaultValue: f.toppings.defaultValue,
    allValues: all,
    required: options.toppingsRequired,
    onValueChange(value, details) {
      report(f.toppings.name, value.join(","), details)
    },
  })
  const planField = createField(handle)
  const planGroup = createRadioGroup(handle, {
    name: f.plan.name,
    required: true,
    defaultValue: options.plan,
    readOnly: options.readOnly,
    disabled: options.disabled,
    loop: options.loop,
    onValueChange(value, details) {
      report(f.plan.name, value, details)
    },
  })
  const emailField = createField(handle, {
    invalid: options.invalid,
  })
  const nicknameField = options.nickname ? createField(handle) : undefined

  return () => {
    const termsError = termsField.error({ match: "valueMissing" })
    const planError = planField.error()
    const emailError = emailField.error()
    const toppingsGroupGroupInput = toppingsGroup.groupInput()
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
          <div mix={termsField.root()}>
            <div class="row">
              <CheckboxControl
                fieldMix={termsField.control()}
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
              <label mix={termsField.label()}>{f.terms.label}</label>
            </div>
            <p mix={termsField.description()}>{f.terms.description}</p>
            {termsError.present ? (
              <div class="field-error" mix={termsError}>
                {f.terms.error}
              </div>
            ) : null}
          </div>

          <fieldset>
            <legend id={f.toppings.legendId}>{f.toppings.legend}</legend>
            <div
              class="form"
              aria-labelledby={f.toppings.legendId}
              mix={toppingsGroup.group()}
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
              {toppingsGroupGroupInput.present ? (
                <input mix={toppingsGroupGroupInput} />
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

          <div mix={planField.root()}>
            <label mix={planField.label()}>{f.plan.label}</label>
            <div class="form" mix={[planField.control(), planGroup.group()]}>
              {f.plan.items.map((item) => {
                const indicator = planGroup.indicator(item.value)
                const input = planGroup.input(item.value, {
                  disabled: item.disabled,
                })
                return (
                  <label key={item.value}>
                    <button
                      class="radio"
                      mix={planGroup.root(item.value, {
                        disabled: item.disabled,
                      })}
                    >
                      {indicator.present ? (
                        <span class="radio-indicator" mix={indicator} />
                      ) : null}
                    </button>
                    {input.present ? <input mix={input} /> : null}
                    {item.label}
                  </label>
                )
              })}
            </div>
            <p mix={planField.description()}>{f.plan.description}</p>
            {planError.present ? (
              <div class="field-error" mix={planError}>
                {planError.state.message}
              </div>
            ) : null}
          </div>

          <div mix={emailField.root()}>
            <label mix={emailField.label()}>{f.email.label}</label>
            <input
              type="email"
              name={f.email.name}
              required
              mix={emailField.control()}
            />
            <p mix={emailField.description()}>{f.email.description}</p>
            {emailError.present ? (
              <div class="field-error" mix={emailError}>
                {emailError.state.message}
              </div>
            ) : null}
          </div>

          {nicknameField ? (
            <div mix={nicknameField.root()}>
              <label mix={nicknameField.label()}>{f.nickname.label}</label>
              <input
                name={f.nickname.name}
                required
                mix={nicknameField.control()}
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
