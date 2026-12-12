import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { on, type Handle } from "@remix-run/component"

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
  const log = useLog(handle)
  const field = createField(handle)
  const autocomplete = createAutocomplete(handle, {
    name: "fruit",
    form: "order",
    required: true,
    defaultValue: "Apple",
    onChange: () => handle.update(),
  })
  return () => (
    <form
      id="order"
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        const data = [...new FormData(event.currentTarget)].map(
          ([name, value]) => `${name}=${value}`
        )
        log(`Submitted ${data.join("&")}`)
      })}
    >
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Fruit</label>

        <input mix={[field.mix.control(), autocomplete.mix.input()]} />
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

        <p mix={field.mix.description()}>Any fruit, listed or not.</p>
        <div>
          {field.error().present ? (
            <div mix={field.mix.error()}>{field.error.message}</div>
          ) : null}
        </div>
      </div>
      <div data-slot="row">
        <button type="submit" data-variant="solid">
          Submit
        </button>
        <button type="reset">Reset</button>
      </div>
    </form>
  )
}

export { Example }
