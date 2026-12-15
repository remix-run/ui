import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { type Handle } from "remix/component"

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
  const disabled = createAutocomplete(handle, {
    disabled: true,
    defaultValue: "Banana",
  })
  const readOnly = createAutocomplete(handle, {
    readOnly: true,
    defaultValue: "Cherry",
  })
  const suggestions = createAutocomplete(handle)
  return () => (
    <div data-slot="stack">
      <div data-slot="stack">
        <label mix={disabled.label()}>Disabled</label>
        <input mix={disabled.input()} />
      </div>

      <div data-slot="stack">
        <label mix={readOnly.label()}>Read-only</label>
        <input mix={readOnly.input()} />
      </div>

      <div data-slot="stack">
        <label mix={suggestions.label()}>Some suggestions disabled</label>
        <input placeholder="Type “b”" mix={suggestions.input()} />
      </div>
      <div mix={suggestions.content()}>
        <div mix={suggestions.list()}>
          {fruits.map((fruit, index) => (
            <div
              key={fruit}
              mix={suggestions.item({
                value: fruit,
                disabled: index % 3 === 0,
              })}
            >
              {fruit}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Example }
