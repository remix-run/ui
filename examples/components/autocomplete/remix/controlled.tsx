import { getLog } from "../../../shared/remix/log"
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
  let value = ""
  let open = false
  const log = getLog(handle)

  const autocomplete = createAutocomplete(handle, {
    value,
    onValueChange: (next, details) => {
      if (next.length > 12) {
        return details.cancel()
      }
      value = next
      handle.update()
      log(`text: ${details.reason}`)
    },
    open,
    onOpenChange: (next, details) => {
      log(`${next ? "opened" : "closed"}: ${details.reason}`)
      open = next
      handle.update()
    },
    onOpenChangeComplete: (next) =>
      log(`${next ? "opened" : "closed"} and settled`),
    onHighlight: (highlighted) =>
      highlighted && log(`highlighted ${highlighted}`),
    debug: true,
  })
  return () => {
    autocomplete.setOptions({ value, open })
    return (
      <div data-slot="stack">
        <label mix={autocomplete.label()}>Fruit (12 characters at most)</label>
        <input mix={autocomplete.input()} />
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
      </div>
    )
  }
}

export { Example }
