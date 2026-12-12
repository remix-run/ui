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
    inlineComplete: true,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>Fruit</label>
        <input placeholder="Type “bl”" mix={autocomplete.mix.input()} />
      </div>
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No fruits found.</div>
          <div mix={autocomplete.mix.list()}>
            {fruits.map((fruit) => (
              <div key={fruit} mix={autocomplete.mix.item({ value: fruit })}>
                {fruit}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
