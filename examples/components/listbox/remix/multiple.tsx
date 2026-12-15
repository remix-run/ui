import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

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
    defaultValue: ["cheese", "onion"],
    onValueChange: (value, details) =>
      log(`${value.join(", ") || "Nothing"} (${details.reason})`),
  })
  return () => (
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
  )
}

export { Example }
