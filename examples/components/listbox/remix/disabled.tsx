import { Check } from "lucide"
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
  let disabled = false

  const listbox = createListbox(handle, {
    multiple: true,
    disabled,
    defaultValue: ["basil"],
  })
  return () => {
    listbox.setOptions({ disabled })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              disabled = !disabled
              handle.update()
            })}
          >
            {disabled ? "Enable the List" : "Disable the List"}
          </button>
        </div>
        <div aria-label="Toppings" mix={listbox}>
          {toppings.map((topping) => {
            const option = listbox.item({
              value: topping.value,
              disabled: topping.value === "olive",
            })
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
      </div>
    )
  }
}

export { Example }
