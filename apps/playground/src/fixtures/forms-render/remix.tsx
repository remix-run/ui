import { createRoot, on, type Handle } from "@remix-run/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"
import { createSwitch } from "@ui-sdk/remix/switch"

function Fixture(handle: Handle) {
  let action = ""
  let nickname = ""
  const redraw = () => handle.update()
  const checkbox = createCheckbox(handle, {
    onChange: redraw,
    onCheckedChange(checked) {
      action = `span:${checked}`
    },
  })
  const custom = createCheckbox(handle, { onChange: redraw })
  const styled = createCheckbox(handle, { onChange: redraw })
  const switcher = createSwitch(handle, {
    defaultChecked: true,
    onChange: redraw,
  })
  const size = createRadioGroup(handle, {
    defaultValue: "small",
    onChange: redraw,
    onValueChange(value) {
      action = `size:${value}`
    },
  })
  const field = createField(handle)
  return () => (
    <div class="fixture">
      <button>Before</button>
      <form
        class="form"
        aria-label="Rendering"
        mix={on("submit", (event) => event.preventDefault())}
      >
        <label>
          <span class="checkbox" mix={checkbox.mix.root()}>
            {checkbox.indicator.present ? (
              <span class="checkbox-indicator" mix={checkbox.mix.indicator()} />
            ) : null}
          </span>
          {checkbox.input.present && <input mix={checkbox.mix.input()} />}
          Rendered as a span
        </label>
        <button aria-label="Render function" mix={custom.mix.root()}>
          {custom.root.checked ? "On" : "Off"}
        </button>
        <button
          aria-label="Class from state"
          class={`checkbox ${styled.root.checked ? "is-checked" : "is-unchecked"}`}
          mix={styled.mix.root()}
        />
        <label>
          <button class="switch" mix={switcher.mix.root()}>
            <span mix={switcher.mix.thumb()}>
              {switcher.thumb.checked ? "I" : "O"}
            </span>
          </button>
          Labelled thumb
        </label>
        <div aria-label="Size" mix={size.mix.group()}>
          {["small", "large"].map((value) => (
            <label key={value}>
              <span class="radio" mix={size.mix.root(value)} />
              {size.input(value).present && (
                <input mix={size.mix.input(value)} />
              )}
              {value === "small" ? "Small" : "Large"}
            </label>
          ))}
        </div>
        <div mix={field.mix.root()}>
          <label mix={field.mix.label()}>Nickname</label>
          <input
            value={nickname}
            mix={[
              field.mix.control(),
              on("input", (event) => {
                nickname = event.currentTarget.value
                handle.update()
              }),
            ]}
          />
        </div>
      </form>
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
