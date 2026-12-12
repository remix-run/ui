import {
  createAutocompleteController,
  createAutocomplete,
} from "@ui-sdk/remix/autocomplete"
import { on, type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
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

      <label mix={autocomplete.mix.label()}>Fruit</label>
      <input mix={autocomplete.mix.input()} />
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No fruits found.</div>
          <div mix={autocomplete.mix.list()}>
            {fruits.map((item) => (
              <div key={item} mix={autocomplete.mix.item({ value: item })}>
                {item}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
