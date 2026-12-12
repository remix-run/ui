import { useLog } from "../../../shared/remix/log"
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
  let value = ""
  function setValue(next: typeof value) {
    value = next
    update()
  }
  let open = false
  function setOpen(next: typeof open) {
    open = next
    update()
  }
  const log = useLog(handle)
  const autocompleteOptions = () =>
    ({
      value,
      onValueChange: (next, details) => {
        if (next.length > 12) {
          return details.cancel()
        }
        setValue(next)
        log(`text: ${details.reason}`)
      },
      open,
      onOpenChange: (next, details) => {
        log(`${next ? "opened" : "closed"}: ${details.reason}`)
        setOpen(next)
      },
      onOpenChangeComplete: (next) =>
        log(`${next ? "opened" : "closed"} and settled`),
      onHighlight: (highlighted) =>
        highlighted && log(`highlighted ${highlighted}`),
      debug: true,
    }) satisfies NonNullable<Parameters<typeof createAutocomplete>[1]>
  const autocomplete = createAutocomplete(handle, {
    ...autocompleteOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    autocomplete.instance.setOptions({
      ...autocompleteOptions(),
      id: autocomplete.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <label mix={autocomplete.mix.label()}>
        Fruit (12 characters at most)
      </label>
      <input mix={autocomplete.mix.input()} />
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
    </div>
  )
}

export { Example }
