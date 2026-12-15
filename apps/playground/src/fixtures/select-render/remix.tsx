import { createRoot, type Handle } from "remix/component"
import { createSelect } from "@ui-sdk/remix/select"
import { selectFixture as f } from "tests/fixtures/select.ts"

function Fixture(handle: Handle) {
  const select = createSelect(handle, {
    name: f.name,
    placeholder: f.placeholder,
  })
  return () => {
    const selectTrigger = select.trigger()
    const selectValue = select.value()
    const selectContent = select.content()
    return (
      <div class="fixture">
        <button>Before</button>
        <label class="label" mix={select.label()}>
          {f.label}
        </label>
        <button
          class={`trigger ${selectTrigger.state.open ? "is-open" : "is-closed"}`}
          mix={selectTrigger}
        >
          <span mix={selectValue}>
            {selectValue.state.placeholder
              ? f.placeholder
              : selectValue.state.label}
          </span>
          <span aria-hidden="true">{selectTrigger.state.open ? "▲" : "▼"}</span>
        </button>
        {selectContent.present ? (
          <div class="popup list-popup" mix={selectContent}>
            <a href="#docs" class="item" mix={select.item("docs")}>
              Docs
            </a>
            {f.items.slice(0, 3).map((item) => (
              <div key={item.value} class="item" mix={select.item(item.value)}>
                {item.label}
              </div>
            ))}
          </div>
        ) : null}
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
