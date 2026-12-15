import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

const toppings = [
  { value: "basil", label: "Basil" },
  { value: "cheese", label: "Extra cheese" },
  { value: "mushroom", label: "Mushroom" },
  { value: "olive", label: "Olive" },
  { value: "onion", label: "Onion" },
  { value: "pepper", label: "Pepper" },
]
function Example(handle: Handle) {
  const log = getLog(handle)
  const listbox = createListbox(handle, {
    multiple: true,
    name: "toppings",
    form: "pizza-order",
    required: true,
    defaultValue: ["cheese"],
  })
  return () => (
    <div data-slot="stack">
      <div aria-label="Toppings" mix={listbox}>
        {toppings.map((topping) => {
          const option = listbox.item({ value: topping.value })
          return (
            <div key={topping.value} mix={option}>
              {topping.label}
              <span mix={option.indicator()}>
                <Icon icon={Check} />
              </span>
            </div>
          )
        })}
      </div>
      <listbox.FormInput />
      <form
        id="pizza-order"
        data-slot="row"
        mix={on("submit", (event) => {
          event.preventDefault()
          log(
            `Ordered ${new FormData(event.currentTarget).getAll("toppings").join(", ")}`
          )
        })}
      >
        <button type="reset">Reset</button>
        <button data-variant="solid">Order</button>
      </form>
    </div>
  )
}

export { Example }
