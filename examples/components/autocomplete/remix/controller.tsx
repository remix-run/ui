import {
  createAutocompleteController,
  createAutocomplete,
} from "@ui-sdk/remix/autocomplete"
import { on, type Handle } from "remix/component"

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
const fruit = createAutocompleteController()
function Example(handle: Handle) {
  const autocomplete = createAutocomplete(handle, {
    controller: fruit,
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          data-size="sm"
          mix={on("click", () => {
            fruit.open()
          })}
        >
          Open
        </button>
        <button
          type="button"
          data-size="sm"
          mix={on("click", () => {
            fruit.setValue("Pea")
          })}
        >
          Type “Pea”
        </button>
        <button
          type="button"
          data-size="sm"
          mix={on("click", () => {
            fruit.clear()
          })}
        >
          Clear
        </button>
        <button
          type="button"
          data-size="sm"
          mix={on("click", () => {
            fruit.focus()
          })}
        >
          Focus
        </button>
      </div>

      <label mix={autocomplete.label()}>Fruit</label>
      <input mix={autocomplete.input()} />
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.empty()}>No fruits found.</div>
        <div mix={autocomplete.list()}>
          {fruits.map((item) => (
            <div key={item} mix={autocomplete.item({ value: item })}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Example }
