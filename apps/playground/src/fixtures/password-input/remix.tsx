import { createRoot, on, type Handle } from "remix/component"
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
  const { form, email, password } = passwordInputFixture

  const field = createField(handle)
  const pw = createPasswordInput(handle, {
    name: password.name,
    controller: reveal,
    ...options,
    ...(controlled && { visible, defaultVisible: undefined }),
    onVisibleChange: (next, details) => {
      if (cancel) {
        return details.cancel()
      }
      visible = next
      action = passwordInputAction.visible(next, details.reason)
      handle.update()
    },
  })

  return () => {
    if (controlled) {
      pw.setOptions({ visible })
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
            <div mix={field.root()}>
              <label mix={field.label()}>{password.label}</label>
              <div class="password-input" mix={pw.root()}>
                <input class="input" mix={[field.control(), pw.control()]} />
                <button
                  class="password-toggle"
                  aria-label={password.toggle}
                  mix={pw.toggle()}
                >
                  <span aria-hidden="true">👁</span>
                </button>
              </div>
              <p mix={field.description()}>{password.description}</p>
            </div>
            <p class="caps-lock">{password.capsLock}</p>
          </fieldset>
          <button type="submit">{form.submit}</button>
          <button type="reset">{form.reset}</button>
        </form>
        <button
          mix={on("click", () => {
            reveal.toggleVisible()
          })}
        >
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
