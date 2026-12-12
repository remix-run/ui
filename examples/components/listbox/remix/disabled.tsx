import { Check } from "lucide"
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
  let disabled = false
  function setDisabled(next: typeof disabled) {
    disabled = next
    update()
  }
  const listboxOptions = () =>
    ({
      multiple: true,
      disabled,
      defaultValue: ["basil"],
    }) satisfies NonNullable<Parameters<typeof createListbox>[1]>
  const listbox = createListbox(handle, {
    ...listboxOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    listbox.instance.setOptions({
      ...listboxOptions(),
      id: listbox.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            setDisabled(!disabled)
          })}
        >
          {disabled ? "Enable the List" : "Disable the List"}
        </button>
      </div>
      <div aria-label="Toppings" mix={listbox.mix.root()}>
        {toppings.map((topping) => (
          <div
            key={topping.value}
            mix={listbox.mix.item({
              value: topping.value,
              disabled: topping.value === "olive",
            })}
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
