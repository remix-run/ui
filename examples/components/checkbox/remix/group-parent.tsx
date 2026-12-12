import { Check, Minus } from "lucide"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, type Handle } from "@remix-run/component"

const toppings = [
  { value: "cheese", label: "Cheese" },
  { value: "mushrooms", label: "Mushrooms" },
  { value: "olives", label: "Olives" },
  { value: "peppers", label: "Peppers" },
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
    defaultValue: ["cheese", "olives"],
    allValues: toppings.map((topping) => topping.value),
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <h3 id="parent-toppings">Toppings</h3>
      <div aria-labelledby="parent-toppings" mix={checkboxGroup.mix.group()}>
        <label data-slot="label">
          <CheckboxOption
            options={{ group: () => checkboxGroup.api, parent: true }}
          >
            <Icon icon={Check} />
            <Icon icon={Minus} />
          </CheckboxOption>
          Select all
        </label>
        <div data-slot="stack">
          {toppings.map((topping) => (
            <label data-slot="label" key={topping.value}>
              <CheckboxOption
                options={{
                  group: () => checkboxGroup.api,
                  value: topping.value,
                }}
              >
                <Icon icon={Check} />
              </CheckboxOption>
              {topping.label}
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Example }
