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
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>Favorite fruit</label>
        <input placeholder="e.g. berry" mix={autocomplete.mix.input()} />
      </div>
      {autocomplete.content().present ? (
        <div mix={autocomplete.mix.content()}>
          <div mix={autocomplete.mix.empty()}>No fruits found.</div>
          <div mix={autocomplete.mix.list()}>
            {fruits.map((fruit) => (
              <div key={fruit} mix={autocomplete.mix.item({ value: fruit })}>
                <span
                  mix={autocomplete.mix.itemText({
                    text: fruit,
                    id: String(fruit),
                  })}
                >
                  {autocomplete
                    .itemText({ text: fruit, id: String(fruit) })
                    .state.segments.map((segment, index) =>
                      segment.match ? (
                        <strong key={index}>{segment.text}</strong>
                      ) : (
                        segment.text
                      )
                    )}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
