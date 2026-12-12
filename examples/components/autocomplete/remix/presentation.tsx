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
    presentation: "sheet",
    onChange: () => handle.update(),
  })
  return () => {
    const inHeader = autocomplete.header.present
    const input = (
      <input placeholder="e.g. Mango" mix={autocomplete.mix.input()} />
    )
    const popup = autocomplete.content.present && (
      <div mix={autocomplete.mix.content()}>
        {inHeader && <div mix={autocomplete.mix.header()}>{input}</div>}
        <div mix={autocomplete.mix.empty()}>No fruits found.</div>
        <div mix={autocomplete.mix.list()}>
          {fruits.map((fruit) => (
            <div key={fruit} mix={autocomplete.mix.item({ value: fruit })}>
              {fruit}
            </div>
          ))}
        </div>
      </div>
    )
    return (
      <>
        <div data-slot="stack">
          <label mix={autocomplete.mix.label()}>Favorite fruit</label>
          {!inHeader && input}
        </div>
        {autocomplete.viewport.present ? (
          <div mix={autocomplete.mix.viewport()}>{popup}</div>
        ) : (
          popup
        )}
      </>
    )
  }
}

export { Example }
