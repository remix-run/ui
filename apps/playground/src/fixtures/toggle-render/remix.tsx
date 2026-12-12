import { createRoot, on, type Handle } from "@remix-run/component"
import { button } from "@ui-sdk/remix/button"
import { separator } from "@ui-sdk/remix/separator"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"

function Fixture(handle: Handle) {
  let action = ""
  const setAction = (next: string) => {
    action = next
    handle.update()
  }
  const star = createToggle(handle, {
    onPressedChange(pressed) {
      setAction(pressed ? "star" : "unstar")
    },
  })
  const view = createToggleGroup(handle, {
    defaultValue: ["grid"],
    onValueChange(value) {
      setAction(value.join(", "))
    },
  })
  const grid = createToggle(handle, { value: "grid", group: () => view.api })
  const list = createToggle(handle, { value: "list", group: () => view.api })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <span
        class="button"
        mix={[button(), on("click", () => setAction("span"))]}
      >
        Span button
      </span>
      <a class="button" href="#old" mix={button({ disabled: true })}>
        Old docs
      </a>
      <button
        class={`toggle ${star.root.pressed ? "is-pressed" : "is-unpressed"}`}
        mix={star.mix.root()}
      >
        <span aria-hidden="true">{star.root.pressed ? "★" : "☆"}</span> Star
      </button>
      <div class="toggle-group" aria-label="View" mix={view.mix.group()}>
        <span class="toggle" mix={grid.mix.root()}>
          Grid
        </span>
        <span class="toggle" mix={list.mix.root()}>
          List
        </span>
      </div>
      <hr class="rule" mix={separator()} />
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
