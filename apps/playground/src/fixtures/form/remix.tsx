import { createRoot, on, type Handle } from "@remix-run/component"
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
  let syncing = false

  const onUpdate = () => {
    if (!syncing) {
      handle.update()
    }
  }

  const profileSet = createFieldSet(handle, {
    disabled: options.disabled || undefined,
    onChange: onUpdate,
  })
  const contactSet = createFieldSet(handle, {
    disabled: contactDisabled || undefined,
    onChange: onUpdate,
  })

  const usernameField = createField(handle, {
    name: f.username.name,
    invalid: invalidOf(errors, f.username.name),
    onChange: onUpdate,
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
    onChange: onUpdate,
  })
  const bioInput = createTextarea(handle, {
    autoResize: true,
    submitShortcut: options.submitShortcut,
  })

  const emailField = createField(handle, {
    name: f.email.name,
    invalid: invalidOf(errors, f.email.name),
    onChange: onUpdate,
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
    onChange: onUpdate,
  })
  const websiteGroup = createInputGroup(handle, {
    onChange: onUpdate,
  })
  const websiteInput = createInput(handle, {
    onValueChange: (value, details) => {
      action = `${f.website.name}:${value}:${details.reason}`
      handle.update()
    },
  })

  return () => {
    syncing = true
    try {
      contactSet.instance.setOptions({
        disabled: contactDisabled || undefined,
        onChange: onUpdate,
      })
      usernameField.instance.setOptions({
        name: f.username.name,
        invalid: invalidOf(errors, f.username.name),
        onChange: onUpdate,
      })
      usernameInput.instance.setOptions(usernameInputOpts())
      bioField.instance.setOptions({
        name: f.bio.name,
        invalid: invalidOf(errors, f.bio.name),
        onChange: onUpdate,
      })
      emailField.instance.setOptions({
        name: f.email.name,
        invalid: invalidOf(errors, f.email.name),
        onChange: onUpdate,
      })
    } finally {
      syncing = false
    }

    const usernameError = usernameField.error
    const bioError = bioField.error
    const emailError = emailField.error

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
          <fieldset class="form" mix={profileSet.mix.set()}>
            <legend mix={profileSet.mix.legend()}>{f.profile.legend}</legend>
            <p mix={profileSet.mix.description()}>{f.profile.description}</p>
            <div mix={usernameField.mix.root()}>
              <label class="label" mix={usernameField.mix.label()}>
                {f.username.label}
              </label>
              <input
                class="input"
                name={f.username.name}
                required
                minLength={3}
                mix={[
                  usernameField.mix.control(),
                  usernameInput.mix.root({ name: f.username.name }),
                ]}
              />
              <p mix={usernameField.mix.description()}>
                {f.username.description}
              </p>
              {usernameError.present ? (
                <div class="field-error" mix={usernameField.mix.error()}>
                  {messageOf(errors, f.username.name) || usernameError.message}
                </div>
              ) : null}
            </div>
            <div mix={bioField.mix.root()}>
              <label class="label" mix={bioField.mix.label()}>
                {f.bio.label}
              </label>
              <textarea
                class="textarea"
                name={f.bio.name}
                mix={[
                  bioField.mix.control(),
                  bioInput.mix.root({ name: f.bio.name }),
                ]}
              />
              <p mix={bioField.mix.description()}>{f.bio.description}</p>
              {bioError.present ? (
                <div class="field-error" mix={bioField.mix.error()}>
                  {messageOf(errors, f.bio.name) || bioError.message}
                </div>
              ) : null}
            </div>
          </fieldset>

          <fieldset class="form" mix={contactSet.mix.set()}>
            <legend mix={contactSet.mix.legend()}>{f.contact.legend}</legend>
            <div mix={emailField.mix.root()}>
              <label class="label" mix={emailField.mix.label()}>
                {f.email.label}
              </label>
              <input
                class="input"
                type="email"
                name={f.email.name}
                mix={[
                  emailField.mix.control(),
                  emailInput.mix.root({ name: f.email.name }),
                ]}
              />
              {emailError.present ? (
                <div class="field-error" mix={emailField.mix.error()}>
                  {messageOf(errors, f.email.name) || emailError.message}
                </div>
              ) : null}
            </div>
            <div mix={websiteField.mix.root()}>
              <label class="label" mix={websiteField.mix.label()}>
                {f.website.label}
              </label>
              <div class="input-group" mix={websiteGroup.mix.group()}>
                <span>{f.website.prefix}</span>
                <input
                  class="input"
                  name={f.website.name}
                  mix={[
                    websiteField.mix.control(),
                    websiteInput.mix.root({ name: f.website.name }),
                  ]}
                />
                {websiteGroup.clear.present ? (
                  <button
                    aria-label={f.website.clear}
                    mix={websiteGroup.mix.clear()}
                  >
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
