import { ChevronDown, X } from "lucide"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { Icon } from "../../../shared/remix/icon"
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
    defaultValue: "Mango",
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={autocomplete.mix.label()}>Fruit</label>
        <div data-slot="row">
          <input mix={autocomplete.mix.input()} />
          {autocomplete.clear().present ? (
            <button aria-label="Clear" mix={autocomplete.mix.clear()}>
              <Icon icon={X} />
            </button>
          ) : null}
          <button aria-label="Show fruits" mix={autocomplete.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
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
