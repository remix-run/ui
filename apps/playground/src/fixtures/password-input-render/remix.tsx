import { createRoot, type Handle } from "remix/component"
import { createPasswordInput } from "@ui-sdk/remix/password-input"

function Fixture(handle: Handle) {
  let action = ""
  const password = createPasswordInput(handle, {
    onVisibleChange(visible) {
      action = `visible: ${visible}`
    },
  })
  return () => {
    const passwordToggle = password.toggle()
    return (
      <div class="fixture">
        <button>Before</button>
        <div class="password-input" mix={password.root()}>
          <input class="input" aria-label="Password" mix={password.control()} />
          <span
            aria-label="Show password"
            class={`password-toggle ${passwordToggle.state.visible ? "is-visible" : "is-hidden"}`}
            mix={passwordToggle}
          >
            <span aria-hidden="true">
              {passwordToggle.state.visible ? "Hide" : "Show"}
            </span>
          </span>
        </div>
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

export { mount }
