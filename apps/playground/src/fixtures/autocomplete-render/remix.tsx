import { createRoot, type Handle } from "@remix-run/component"
import {
  createAutocomplete,
  type AutocompleteItemProps,
} from "@ui-sdk/remix/autocomplete"
import { autocompleteFixture as f } from "tests/fixtures/autocomplete.ts"

function Item(
  handle: Handle<{
    field: ReturnType<typeof createAutocomplete>
    highlighted: boolean
    item: AutocompleteItemProps & { value: string; label: string }
  }>
) {
  return () => {
    const { field, item, highlighted } = handle.props
    return (
      <div class="item" mix={field.mix.item(item.value, { label: item.label })}>
        {item.label}
        {highlighted ? " ←" : ""}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const field = createAutocomplete(handle, {
    name: f.name,
    onChange: () => handle.update(),
  })
  field.on(handle, { highlight: () => handle.update() })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <label class="label" mix={field.mix.label()}>
        {f.label}
      </label>
      <input
        class={`input ${field.input.open ? "is-open" : "is-closed"}`}
        mix={field.mix.input()}
      />
      <button aria-label={f.trigger} mix={field.mix.trigger()}>
        ▾
      </button>
      {field.content.present ? (
        <div class="popup list-popup" mix={field.mix.content()}>
          <div mix={field.mix.list()}>
            <a
              href="#docs"
              class="item"
              mix={field.mix.item("docs", { label: "Docs" })}
            >
              Docs
            </a>
            {f.items.slice(0, 3).map((item) => (
              <Item
                key={item.value}
                field={field}
                item={item}
                highlighted={field.item(item.value).highlighted}
              />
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
