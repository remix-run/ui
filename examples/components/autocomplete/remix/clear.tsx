import { ChevronDown, X } from "lucide"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { Icon } from "../../../shared/remix/icon"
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
    defaultValue: "Mango",
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.label()}>Fruit</label>
        <div data-slot="row">
          <input mix={autocomplete.input()} />
          <button aria-label="Clear" mix={autocomplete.clear()}>
            <Icon icon={X} />
          </button>
          <button aria-label="Show fruits" mix={autocomplete.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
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
