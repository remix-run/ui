import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Plan</label>
      <div mix={[field.mix.control(), group.mix.group()]}>
        {plans.map(({ value, label, description }) => (
          <label data-slot="card" key={value}>
            <span data-slot="stack">
              <span>{label}</span>
              <span data-slot="hint">{description}</span>
            </span>
            <button mix={group.mix.root(value)}>
              {group.indicator(value).present && (
                <span mix={group.mix.indicator(value)} />
              )}
            </button>
          </label>
        ))}
      </div>
    </div>
  )
}

export { Example }
