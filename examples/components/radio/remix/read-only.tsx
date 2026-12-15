import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    defaultValue: "pro",
    readOnly: true,
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Your plan</label>
        <p mix={field.description()}>Ask an admin to change plans.</p>
        <div mix={group.group()}>
          <group.Context>
            {plans.map(({ value, label }) => {
              return (
                <label data-slot="label" key={value}>
                  <button mix={group.root(value)}>
                    <span mix={group.indicator(value)} />
                  </button>
                  {label}
                </label>
              )
            })}
          </group.Context>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
