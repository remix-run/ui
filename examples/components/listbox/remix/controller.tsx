import { createListboxController, createListbox } from "@ui-sdk/remix/listbox"
import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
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
  const controller = createListboxController<string, true>()
  const listbox = createListbox(handle, {
    multiple: true,
    controller,
    onValueChange: (value, details) =>
      log(`${value.length} selected (${details.reason})`),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            controller.selectAll()
          })}
        >
          Select All
        </button>
        <button
          type="button"
          mix={on("click", () => {
            controller.clear()
          })}
        >
          Clear
        </button>
        <button
          type="button"
          mix={on("click", () => {
            controller.focus()
          })}
        >
          Focus
        </button>
      </div>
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
    </div>
  )
}

export { Example }
