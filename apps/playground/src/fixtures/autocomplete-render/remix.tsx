import { createRoot, type Handle } from "remix/component"
import {
  createAutocomplete,
  type AutocompleteItemProps,
} from "@ui-sdk/remix/autocomplete"
import { autocompleteFixture as f } from "tests/fixtures/autocomplete.ts"

function Item(
  handle: Handle<{
    field: ReturnType<typeof createAutocomplete>
    item: AutocompleteItemProps & { value: string; label: string }
  }>
) {
  const { field } = handle.props
  const { value } = handle.props.item
  field.item(value).subscribe(handle)

  return () => {
    const { label } = handle.props.item
    const item = field.item(value, { label })
    return (
      <div class="item" mix={item}>
        {label}
        {item.state.highlighted ? " ←" : ""}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const field = createAutocomplete(
    { id: handle.id, signal: handle.signal },
    { name: f.name }
  )
  const input = field.input()
  input.subscribe(handle)
  const content = field.content()
  content.subscribe(handle)

  return () => (
    <div class="fixture">
      <button>Before</button>
      <label class="label" mix={field.label()}>
        {f.label}
      </label>
      <input
        class={`input ${input.state.open ? "is-open" : "is-closed"}`}
        mix={input}
      />
      <button aria-label={f.trigger} mix={field.trigger()}>
        ▾
      </button>
      {content.present ? (
        <div class="popup list-popup" mix={content}>
          <div mix={field.list()}>
            <a
              href="#docs"
              class="item"
              mix={field.item("docs", { label: "Docs" })}
            >
              Docs
            </a>
            {f.items.slice(0, 3).map((item) => (
              <Item key={item.value} field={field} item={item} />
            ))}
          </div>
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
