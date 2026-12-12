import { createRoot, on, type Handle } from "@remix-run/component"
import { createField, createFieldSet } from "@ui-sdk/remix/field"
import { createInput, createInputGroup } from "@ui-sdk/remix/input"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Fixture(handle: Handle) {
  let renders = 0
  const set = createFieldSet(handle)
  const inputField = createField(handle)
  const textareaField = createField(handle)
  const input = createInput(handle, { onChange: () => handle.update() })
  const textarea = createTextarea(handle, {
    autoResize: true,
    onChange: () => handle.update(),
  })
  const searchGroup = createInputGroup(handle, {
    onChange: () => handle.update(),
  })
  const search = createInput(handle)
  return () => (
    <div class="fixture">
      <button>Before</button>
      <fieldset class="form" mix={set.mix.set()}>
        <div mix={set.mix.legend()}>Legend as a div</div>
        <div mix={inputField.mix.root()}>
          <label mix={inputField.mix.label()}>Render function</label>
          <input
            class="input"
            data-state={input.root.filled ? "filled" : "empty"}
            mix={[inputField.mix.control(), input.mix.root()]}
          />
        </div>
        <div mix={textareaField.mix.root()}>
          <label mix={textareaField.mix.label()}>Class from state</label>
          <textarea
            class={`textarea ${textarea.root.filled ? "is-filled" : "is-empty"}`}
            mix={[textareaField.mix.control(), textarea.mix.root()]}
          />
        </div>
        <div class="input-group" mix={searchGroup.mix.group()}>
          <input class="input" aria-label="Search" mix={search.mix.root()} />
          {searchGroup.clear.present ? (
            <span
              role="button"
              tabindex={0}
              aria-label="Clear search"
              mix={searchGroup.mix.clear()}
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

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
