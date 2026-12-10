import { createRoot, on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createPasswordInput,
  createPasswordInputController,
} from "@ui-sdk/remix/password-input"
import {
  passwordInputAction,
  passwordInputFixture,
  passwordInputOptions,
} from "tests/fixtures/password-input.ts"

const reveal = createPasswordInputController()

function Fixture(handle: Handle) {
  const { controlled, cancel, ...options } = passwordInputOptions()
  let action = ""
  let visible = !!options.defaultVisible
  let syncing = false
  const { form, email, password } = passwordInputFixture

  const field = createField(handle)
  const pwOptions = () => ({
    name: password.name,
    controller: reveal,
    ...options,
    ...(controlled && { visible, defaultVisible: undefined }),
    onVisibleChange: (
      next: boolean,
      details: { cancel: () => void; reason: string }
    ) => {
      if (cancel) {
        return details.cancel()
      }
      visible = next
      action = passwordInputAction.visible(next, details.reason)
      handle.update()
    },
  })
  const pw = createPasswordInput(handle, {
    ...pwOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  return () => {
    if (controlled) {
      syncing = true
      try {
        pw.instance.setOptions(pwOptions())
      } finally {
        syncing = false
      }
    }
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          aria-label={form.label}
          class="password-form"
          mix={on("submit", (event) => {
            event.preventDefault()
            const input = event.currentTarget.elements.namedItem(
              password.name
            ) as HTMLInputElement
            action = passwordInputAction.submit(input.type)
            handle.update()
          })}
        >
          <fieldset>
            <legend>{form.account}</legend>
            <label>
              {email.label}{" "}
              <input
                class="input"
                name={email.name}
                defaultValue={email.defaultValue}
              />
            </label>
            <div mix={field.mix.root()}>
              <label mix={field.mix.label()}>{password.label}</label>
              <div class="password-input" mix={pw.mix.root()}>
                <input
                  class="input"
                  value={options.value}
                  defaultValue={
                    options.value === undefined
                      ? options.defaultValue
                      : undefined
                  }
                  mix={[field.mix.control(), pw.mix.control()]}
                />
                <button
                  class="password-toggle"
                  aria-label={password.toggle}
                  mix={pw.mix.toggle()}
                >
                  <span aria-hidden="true">👁</span>
                </button>
              </div>
              <p mix={field.mix.description()}>{password.description}</p>
            </div>
            <p class="caps-lock">{password.capsLock}</p>
          </fieldset>
          <button type="submit">{form.submit}</button>
          <button type="reset">{form.reset}</button>
        </form>
        <button mix={on("click", () => reveal.toggleVisible())}>
          {passwordInputFixture.controller}
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
