import { createRoot, on, type Handle } from "remix/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"
import { createSwitch } from "@ui-sdk/remix/switch"

function Fixture(handle: Handle) {
  let action = ""
  let nickname = ""
  const checkbox = createCheckbox(handle, {
    onCheckedChange(checked) {
      action = `span:${checked}`
      handle.update()
    },
  })
  const custom = createCheckbox(handle)
  const styled = createCheckbox(handle)
  const switcher = createSwitch(handle, {
    defaultChecked: true,
  })
  const size = createRadioGroup(handle, {
    defaultValue: "small",
    onValueChange(value) {
      action = `size:${value}`
      handle.update()
    },
  })
  const field = createField(handle)
  return () => {
    const checkboxIndicator = checkbox.indicator()
    const checkboxInput = checkbox.input()
    const customRoot = custom.root()
    const styledRoot = styled.root()
    const switcherThumb = switcher.thumb()
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          class="form"
          aria-label="Rendering"
          mix={on("submit", (event) => event.preventDefault())}
        >
          <label>
            <span class="checkbox" mix={checkbox.root()}>
              {checkboxIndicator.present ? (
                <span class="checkbox-indicator" mix={checkboxIndicator} />
              ) : null}
            </span>
            {checkboxInput.present && <input mix={checkboxInput} />}
            Rendered as a span
          </label>
          <button aria-label="Render function" mix={customRoot}>
            {customRoot.state.checked ? "On" : "Off"}
          </button>
          <button
            aria-label="Class from state"
            class={`checkbox ${styledRoot.state.checked ? "is-checked" : "is-unchecked"}`}
            mix={styledRoot}
          />
          <label>
            <button class="switch" mix={switcher.root()}>
              <span mix={switcherThumb}>
                {switcherThumb.state.checked ? "I" : "O"}
              </span>
            </button>
            Labelled thumb
          </label>
          <div aria-label="Size" mix={size.group()}>
            {["small", "large"].map((value) => {
              const sizeInput = size.input(value)
              return (
                <label key={value}>
                  <span class="radio" mix={size.root(value)} />
                  {sizeInput.present && <input mix={sizeInput} />}
                  {value === "small" ? "Small" : "Large"}
                </label>
              )
            })}
          </div>
          <div mix={field.root()}>
            <label mix={field.label()}>Nickname</label>
            <input
              value={nickname}
              mix={[
                field.control(),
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
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
