import { createRoot, on, type Handle } from "remix/component"
import { createField, createFieldSet } from "@ui-sdk/remix/field"
import { createInput, createInputGroup } from "@ui-sdk/remix/input"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Fixture(handle: Handle) {
  let renders = 0
  const set = createFieldSet(handle)
  const inputField = createField(handle)
  const textareaField = createField(handle)
  const input = createInput(handle)
  const textarea = createTextarea(handle, {
    autoResize: true,
  })
  const searchGroup = createInputGroup(handle)
  const search = createInput(handle)
  return () => {
    const inputRoot = input.root()
    const textareaRoot = textarea.root()
    const searchGroupClear = searchGroup.clear()
    return (
      <div class="fixture">
        <button>Before</button>
        <fieldset class="form" mix={set.set()}>
          <div mix={set.legend()}>Legend as a div</div>
          <div mix={inputField.root()}>
            <label mix={inputField.label()}>Render function</label>
            <input
              class="input"
              data-state={inputRoot.state.filled ? "filled" : "empty"}
              mix={[inputField.control(), inputRoot]}
            />
          </div>
          <div mix={textareaField.root()}>
            <label mix={textareaField.label()}>Class from state</label>
            <textarea
              class={`textarea ${textareaRoot.state.filled ? "is-filled" : "is-empty"}`}
              mix={[textareaField.control(), textareaRoot]}
            />
          </div>
          <div class="input-group" mix={searchGroup.group()}>
            <input class="input" aria-label="Search" mix={search.root()} />
            {searchGroupClear.present ? (
              <span
                role="button"
                tabindex={0}
                aria-label="Clear search"
                mix={searchGroupClear}
              >
                ×
              </span>
            ) : null}
          </div>
        </fieldset>
        <button
          type="button"
          mix={on("click", () => {
            renders++
            handle.update()
          })}
        >
          Render again ({renders})
        </button>
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
