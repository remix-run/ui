import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "@remix-run/component"

const fruits = [
  "Apple",
  "Apricot",
  "Avocado",
  "Banana",
  "Blackberry",
  "Blueberry",
  "Cherry",
  "Grape",
  "Lemon",
  "Mango",
  "Orange",
  "Peach",
  "Pear",
  "Pineapple",
  "Strawberry",
]
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    disabled: true,
    defaultValue: "Banana",
    onChange: () => handle.update(),
  })
  const autocomplete1 = createAutocomplete(handle, {
    readOnly: true,
    defaultValue: "Cherry",
    onChange: () => handle.update(),
  })
  const autocomplete2 = createAutocomplete(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>Disabled</label>
        <input mix={autocomplete.mix.input()} />
      </div>

      <div data-slot="stack">
        <label mix={autocomplete1.mix.label()}>Read-only</label>
        <input mix={autocomplete1.mix.input()} />
      </div>

      <div data-slot="stack">
        <label mix={autocomplete2.mix.label()}>Some suggestions disabled</label>
        <input placeholder="Type “b”" mix={autocomplete2.mix.input()} />
      </div>
      {autocomplete2.content().present ? (
        <div mix={autocomplete2.mix.content()}>
          <div mix={autocomplete2.mix.list()}>
            {fruits.map((fruit, index) => (
              <div
                key={fruit}
                mix={autocomplete2.mix.item({
                  value: fruit,
                  disabled: index % 3 === 0,
                })}
              >
                {fruit}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
