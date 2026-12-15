import { Check } from "lucide"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, type Handle } from "remix/component"

const toppings = [
  { value: "cheese", label: "جبن" },
  { value: "mushrooms", label: "فطر" },
  { value: "olives", label: "زيتون" },
  { value: "peppers", label: "فلفل" },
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
    <div data-slot="stack" dir="rtl">
      <h3 id="rtl-toppings">الإضافات</h3>
      <div aria-labelledby="rtl-toppings" mix={group.group()}>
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
