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
  const autocomplete = createAutocomplete(handle)
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.label()}>Favorite fruit</label>
        <input placeholder="e.g. berry" mix={autocomplete.input()} />
      </div>
      <div mix={autocomplete.content()}>
        <div mix={autocomplete.empty()}>No fruits found.</div>
        <div mix={autocomplete.list()}>
          {fruits.map((fruit) => {
            const option = autocomplete.item({ value: fruit })
            const text = option.text({ text: fruit })
            return (
              <div key={fruit} mix={option}>
                <span mix={text}>
                  {text.state.segments.map((segment, index) =>
                    segment.match ? (
                      <strong key={index}>{segment.text}</strong>
                    ) : (
                      segment.text
                    )
                  )}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export { Example }
