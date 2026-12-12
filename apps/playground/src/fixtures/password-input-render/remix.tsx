import { createRoot, type Handle } from "@remix-run/component"
import { createPasswordInput } from "@ui-sdk/remix/password-input"

function Fixture(handle: Handle) {
  let action = ""
  const password = createPasswordInput(handle, {
    onChange: () => handle.update(),
    onVisibleChange(visible) {
      action = `visible: ${visible}`
    },
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="password-input" mix={password.mix.root()}>
        <input
          class="input"
          aria-label="Password"
          mix={password.mix.control()}
        />
        <span
          aria-label="Show password"
          class={`password-toggle ${password.toggle.visible ? "is-visible" : "is-hidden"}`}
          mix={password.mix.toggle()}
        >
          <span aria-hidden="true">
            {password.toggle.visible ? "Hide" : "Show"}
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
