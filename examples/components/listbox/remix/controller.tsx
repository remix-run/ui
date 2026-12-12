import { createListboxController, createListbox } from "@ui-sdk/remix/listbox"
import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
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
  const controller = createListboxController<string, true>()
  const listbox = createListbox(handle, {
    multiple: true,
    controller,
    onValueChange: (value, details) =>
      log(`${value.length} selected (${details.reason})`),
    onChange: () => handle.update(),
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
    </div>
  )
}

export { Example }
