import { createRoot, on, type Handle } from "remix/component"
import { createField, createFieldSet } from "@ui-sdk/remix/field"
import { createInput, createInputGroup } from "@ui-sdk/remix/input"
import { createTextarea } from "@ui-sdk/remix/textarea"
import {
  formFixture as f,
  formOptions,
  invalidOf,
  messageOf,
  save,
  serializeData,
  without,
  type FormErrors,
} from "tests/fixtures/form.ts"

function Fixture(handle: Handle) {
  const options = formOptions()
  let errors: FormErrors | undefined = options.errors
  let action = ""
  let submitted = ""
  let username = ""
  let contactDisabled = false
  let pending = false

  const profileSet = createFieldSet(handle, {
    disabled: options.disabled || undefined,
  })
  const contactSet = createFieldSet(handle, {
    disabled: contactDisabled || undefined,
  })

  const usernameField = createField(handle, {
    name: f.username.name,
    invalid: invalidOf(errors, f.username.name),
  })
  const usernameInputOpts = () => ({
    ...(options.controlled && { value: username }),
    onValueChange: (
      value: string,
      details: { reason: string; cancel: () => void }
    ) => {
      if (options.noDigits && /\d/.test(value)) {
        return details.cancel()
      }
      action = `${f.username.name}:${value}:${details.reason}`
      username = value
      errors = without(errors, f.username.name)
      handle.update()
    },
  })
  const usernameInput = createInput(handle, usernameInputOpts())

  const bioField = createField(handle, {
    name: f.bio.name,
    invalid: invalidOf(errors, f.bio.name),
  })
  const bioInput = createTextarea(handle, {
    autoResize: true,
    submitShortcut: options.submitShortcut,
  })

  const emailField = createField(handle, {
    name: f.email.name,
    invalid: invalidOf(errors, f.email.name),
  })
  const emailInput = createInput(handle, {
    defaultValue: f.email.defaultValue,
    onValueChange: () => {
      errors = without(errors, f.email.name)
      handle.update()
    },
  })

  const websiteField = createField(handle, {
    name: f.website.name,
  })
  const websiteGroup = createInputGroup(handle)
  const websiteInput = createInput(handle, {
    onValueChange: (value, details) => {
      action = `${f.website.name}:${value}:${details.reason}`
      handle.update()
    },
  })

  return () => {
    contactSet.setOptions({ disabled: contactDisabled || undefined })
    usernameField.setOptions({
      name: f.username.name,
      invalid: invalidOf(errors, f.username.name),
    })
    usernameInput.setOptions(usernameInputOpts())
    bioField.setOptions({
      name: f.bio.name,
      invalid: invalidOf(errors, f.bio.name),
    })
    emailField.setOptions({
      name: f.email.name,
      invalid: invalidOf(errors, f.email.name),
    })
    const usernameError = usernameField.error()
    const bioError = bioField.error()
    const emailError = emailField.error()

    const websiteGroupClear = websiteGroup.clear()
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          class="form"
          aria-label={f.formLabel}
          mix={[
            on("submit", async (event) => {
              event.preventDefault()
              if (pending) {
                return
              }
              const data = new FormData(event.currentTarget as HTMLFormElement)
              pending = true
              try {
                const result = await save(data, options.action)
                errors = result
                if (!result) {
                  submitted = serializeData(data)
                }
                handle.update()
              } catch {
                // Fake server error: keep current form state.
              } finally {
                pending = false
              }
            }),
            on("reset", () => {
              errors = undefined
              handle.update()
            }),
          ]}
        >
          <fieldset class="form" mix={profileSet.set()}>
            <legend mix={profileSet.legend()}>{f.profile.legend}</legend>
            <p mix={profileSet.description()}>{f.profile.description}</p>
            <div mix={usernameField.root()}>
              <label class="label" mix={usernameField.label()}>
                {f.username.label}
              </label>
              <input
                class="input"
                name={f.username.name}
                required
                minLength={3}
                mix={[
                  usernameField.control(),
                  usernameInput.root({ required: true }),
                ]}
              />
              <p mix={usernameField.description()}>{f.username.description}</p>
              {usernameError.present ? (
                <div class="field-error" mix={usernameError}>
                  {messageOf(errors, f.username.name) ||
                    usernameError.state.message}
                </div>
              ) : null}
            </div>
            <div mix={bioField.root()}>
              <label class="label" mix={bioField.label()}>
                {f.bio.label}
              </label>
              <textarea
                class="textarea"
                name={f.bio.name}
                mix={[bioField.control(), bioInput.root()]}
              />
              <p mix={bioField.description()}>{f.bio.description}</p>
              {bioError.present ? (
                <div class="field-error" mix={bioError}>
                  {messageOf(errors, f.bio.name) || bioError.state.message}
                </div>
              ) : null}
            </div>
          </fieldset>

          <fieldset class="form" mix={contactSet.set()}>
            <legend mix={contactSet.legend()}>{f.contact.legend}</legend>
            <div mix={emailField.root()}>
              <label class="label" mix={emailField.label()}>
                {f.email.label}
              </label>
              <input
                class="input"
                type="email"
                name={f.email.name}
                defaultValue={f.email.defaultValue}
                mix={[emailField.control(), emailInput.root()]}
              />
              {emailError.present ? (
                <div class="field-error" mix={emailError}>
                  {messageOf(errors, f.email.name) || emailError.state.message}
                </div>
              ) : null}
            </div>
            <div mix={websiteField.root()}>
              <label class="label" mix={websiteField.label()}>
                {f.website.label}
              </label>
              <div class="input-group" mix={websiteGroup.group()}>
                <span>{f.website.prefix}</span>
                <input
                  class="input"
                  name={f.website.name}
                  mix={[websiteField.control(), websiteInput.root()]}
                />
                {websiteGroupClear.present ? (
                  <button aria-label={f.website.clear} mix={websiteGroupClear}>
                    ×
                  </button>
                ) : null}
              </div>
            </div>
          </fieldset>

          <div class="row">
            <button type="submit">Save</button>
            <button type="reset">Reset</button>
          </div>
        </form>
        <button
          type="button"
          mix={on("click", () => {
            contactDisabled = !contactDisabled
            handle.update()
          })}
        >
          Toggle contact
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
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
