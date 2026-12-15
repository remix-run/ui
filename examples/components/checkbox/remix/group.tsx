import { Check } from "lucide"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, type Handle } from "remix/component"

const toppings = [
  { value: "cheese", label: "Cheese" },
  { value: "mushrooms", label: "Mushrooms" },
  { value: "olives", label: "Olives" },
  { value: "peppers", label: "Peppers" },
]
function CheckboxOption(
  handle: Handle<{ value: string; children?: RemixNode }>
) {
  const checkbox = createCheckbox(handle, { value: handle.props.value })
  return () => (
    <>
      <button mix={checkbox}>
        <span mix={checkbox.indicator()}>{handle.props.children}</span>
      </button>
      <checkbox.FormInput />
    </>
  )
}
function Example(handle: Handle) {
  const group = createCheckboxGroup(handle, {
    defaultValue: ["cheese"],
  })
  return () => (
    <div data-slot="stack">
      <h3 id="basic-toppings">Toppings</h3>
      <div aria-labelledby="basic-toppings" mix={group.group()}>
        <group.Context>
          {toppings.map((topping) => (
            <label data-slot="label" key={topping.value}>
              <CheckboxOption value={topping.value}>
                <Icon icon={Check} />
              </CheckboxOption>
              {topping.label}
            </label>
          ))}
        </group.Context>
      </div>
    </div>
  )
}

export { Example }
