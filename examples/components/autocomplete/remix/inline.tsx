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
  const autocomplete = createAutocomplete(handle, {
    inlineComplete: true,
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.label()}>Fruit</label>
        <input placeholder="Type “bl”" mix={autocomplete.input()} />
      </div>
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.empty()}>No fruits found.</div>
        <div mix={autocomplete.list()}>
          {fruits.map((fruit) => (
            <div key={fruit} mix={autocomplete.item({ value: fruit })}>
              {fruit}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export { Example }
