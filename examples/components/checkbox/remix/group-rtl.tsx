import { Check } from "lucide"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, type Handle } from "@remix-run/component"

const toppings = [
  { value: "cheese", label: "جبن" },
  { value: "mushrooms", label: "فطر" },
  { value: "olives", label: "زيتون" },
  { value: "peppers", label: "فلفل" },
]
function CheckboxOption(
  handle: Handle<{
    options: NonNullable<Parameters<typeof createCheckbox>[1]>
    children?: RemixNode
  }>
) {
  const checkbox = createCheckbox(handle, {
    ...handle.props.options,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={checkbox.mix.root()}>
        {checkbox.indicator.present && (
          <span mix={checkbox.mix.indicator()}>{handle.props.children}</span>
        )}
      </button>
      {checkbox.input.present && <input mix={checkbox.mix.input()} />}
    </>
  )
}
function Example(handle: Handle) {
  const checkboxGroup = createCheckboxGroup(handle, {
    defaultValue: ["cheese"],
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack" dir="rtl">
      <h3 id="rtl-toppings">الإضافات</h3>
      <div aria-labelledby="rtl-toppings" mix={checkboxGroup.mix.group()}>
        {toppings.map((topping) => (
          <label data-slot="label" key={topping.value}>
            <CheckboxOption
              options={{ group: () => checkboxGroup.api, value: topping.value }}
            >
              <Icon icon={Check} />
            </CheckboxOption>
            {topping.label}
          </label>
        ))}
      </div>
    </div>
  )
}

export { Example }
