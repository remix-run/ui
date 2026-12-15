import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

const plans = [
  {
    value: "hobby",
    label: "Hobby",
    description: "Free for personal projects.",
  },
  {
    value: "pro",
    label: "Pro",
    description: "$20 per month for growing teams.",
  },
  {
    value: "enterprise",
    label: "Enterprise",
    description: "Custom pricing and support.",
  },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    defaultValue: "hobby",
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Plan</label>
        <div mix={group.group()}>
          <group.Context>
            {plans.map(({ value, label, description }) => {
              return (
                <label data-slot="card" key={value}>
                  <span data-slot="stack">
                    <span>{label}</span>
                    <span data-slot="hint">{description}</span>
                  </span>
                  <button mix={group.root(value)}>
                    <span mix={group.indicator(value)} />
                  </button>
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
