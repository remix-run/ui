import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createAutocomplete } from "@ui-sdk/remix/autocomplete"
import { on, type Handle } from "remix/component"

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
  const log = getLog(handle)
  const field = createField(handle)
  const autocomplete = createAutocomplete(handle, {
    name: "fruit",
    form: "order",
    required: true,
    defaultValue: "Apple",
  })
  return () => {
    const error = field.error()
    return (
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
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Fruit</label>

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

            <p mix={field.description()}>Any fruit, listed or not.</p>
            <div>
              <div mix={error}>{error.state.message}</div>
            </div>
          </field.Context>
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
}

export { Example }
