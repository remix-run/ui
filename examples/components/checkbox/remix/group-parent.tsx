import { Check, Minus } from "lucide"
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
  handle: Handle<{
    value?: string
    parent?: boolean
    children?: RemixNode
  }>
) {
  const checkbox = createCheckbox(handle, {
    value: handle.props.value,
    parent: handle.props.parent,
  })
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
    defaultValue: ["cheese", "olives"],
    allValues: toppings.map((topping) => topping.value),
  })
  return () => (
    <div data-slot="stack">
      <h3 id="parent-toppings">Toppings</h3>
      <div aria-labelledby="parent-toppings" mix={group.group()}>
        <group.Context>
          <label data-slot="label">
            <CheckboxOption parent>
              <Icon icon={Check} />
              <Icon icon={Minus} />
            </CheckboxOption>
            Select all
          </label>
          <div data-slot="stack">
            {toppings.map((topping) => (
              <label data-slot="label" key={topping.value}>
                <CheckboxOption value={topping.value}>
                  <Icon icon={Check} />
                </CheckboxOption>
                {topping.label}
              </label>
            ))}
          </div>
        </group.Context>
      </div>
    </div>
  )
}

export { Example }
