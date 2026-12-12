import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
    defaultValue: ["cheese", "onion"],
    onValueChange: (value, details) =>
      log(`${value.join(", ") || "Nothing"} (${details.reason})`),
    onChange: () => handle.update(),
  })
  return () => (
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
  )
}

export { Example }
