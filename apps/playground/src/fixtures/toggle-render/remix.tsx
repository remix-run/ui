import { createRoot, on, type Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"
import { createSeparator } from "@ui-sdk/remix/separator"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"

function Fixture(handle: Handle) {
  let action = ""
  const setAction = (next: string) => {
    action = next
    handle.update()
  }
  const spanButton = createButton(handle)
  const oldDocs = createButton(handle, { disabled: true })
  const rule = createSeparator(handle)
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
  return () => {
    const starRoot = star.root()
    return (
      <div class="fixture">
        <button>Before</button>
        <span
          class="button"
          mix={[spanButton.root(), on("click", () => setAction("span"))]}
        >
          Span button
        </span>
        <a class="button" href="#old" mix={oldDocs.root()}>
          Old docs
        </a>
        <button
          class={`toggle ${starRoot.state.pressed ? "is-pressed" : "is-unpressed"}`}
          mix={starRoot}
        >
          <span aria-hidden="true">{starRoot.state.pressed ? "★" : "☆"}</span>{" "}
          Star
        </button>
        <div class="toggle-group" aria-label="View" mix={view.group()}>
          <span class="toggle" mix={grid.root()}>
            Grid
          </span>
          <span class="toggle" mix={list.root()}>
            List
          </span>
        </div>
        <hr class="rule" mix={rule.root()} />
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
