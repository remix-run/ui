import { createRoot, type Handle } from "@remix-run/component"
import { createSelect } from "@ui-sdk/remix/select"
import { selectFixture as f } from "tests/fixtures/select.ts"

function Fixture(handle: Handle) {
  const select = createSelect(handle, {
    name: f.name,
    placeholder: f.placeholder,
    onChange: () => handle.update(),
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <label class="label" mix={select.mix.label()}>
        {f.label}
      </label>
      <button
        class={`trigger ${select.trigger.open ? "is-open" : "is-closed"}`}
        mix={select.mix.trigger()}
      >
        <span mix={select.mix.value()}>
          {select.value.placeholder ? f.placeholder : select.value.label}
        </span>
        <span aria-hidden="true">{select.trigger.open ? "▲" : "▼"}</span>
      </button>
      {select.content.present ? (
        <div class="popup list-popup" mix={select.mix.content()}>
          <a href="#docs" class="item" mix={select.mix.item("docs")}>
            Docs
          </a>
          {f.items.slice(0, 3).map((item) => (
            <div
              key={item.value}
              class="item"
              mix={select.mix.item(item.value)}
            >
              {item.label}
            </div>
          ))}
        </div>
      ) : null}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
