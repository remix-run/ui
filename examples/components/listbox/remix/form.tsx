import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

const toppings = [
  { value: "basil", label: "Basil" },
  { value: "cheese", label: "Extra cheese" },
  { value: "mushroom", label: "Mushroom" },
  { value: "olive", label: "Olive" },
  { value: "onion", label: "Onion" },
  { value: "pepper", label: "Pepper" },
]
function Example(handle: Handle) {
  const log = useLog(handle)
  const listbox = createListbox(handle, {
    multiple: true,
    name: "toppings",
    form: "pizza-order",
    required: true,
    defaultValue: ["cheese"],
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div aria-label="Toppings" mix={listbox.mix.root()}>
        {toppings.map((topping) => (
          <div
            key={topping.value}
            mix={listbox.mix.item({ value: topping.value })}
          >
            {topping.label}
            {listbox.itemIndicator({
              item: listbox.api.internal.keyOf(topping.value),
            }).present ? (
              <span
                mix={listbox.mix.itemIndicator({
                  item: listbox.api.internal.keyOf(topping.value),
                })}
              >
                <Icon icon={Check} />
              </span>
            ) : null}
          </div>
        ))}
      </div>
      {listbox.formInput.present && (
        <>
          <textarea mix={listbox.mix.formInput()} />
          {(listbox.api.internal.serialized() as string[]).map((value) => (
            <input
              key={value}
              mix={listbox.mix.valueInput(value, { id: value })}
            />
          ))}
        </>
      )}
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
