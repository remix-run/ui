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
    presentation: "sheet",
  })
  return () => {
    const header = autocomplete.header()
    const inHeader = header.present
    const input = <input placeholder="e.g. Mango" mix={autocomplete.input()} />
    return (
      <>
        <div data-slot="stack">
          <label mix={autocomplete.label()}>Favorite fruit</label>
          {!inHeader && input}
        </div>
        <div mix={autocomplete.viewport()}>
          <div mix={autocomplete.content()}>
            {inHeader && <div mix={header}>{input}</div>}
            <div mix={autocomplete.empty()}>No fruits found.</div>
            <div mix={autocomplete.list()}>
              {fruits.map((fruit) => (
                <div key={fruit} mix={autocomplete.item({ value: fruit })}>
                  {fruit}
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    )
  }
}

export { Example }
