import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
    readOnly: true,
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Your plan</label>
      <p mix={field.mix.description()}>Ask an admin to change plans.</p>
      <div mix={[field.mix.control(), group.mix.group()]}>
        {plans.map(({ value, label }) => (
          <label data-slot="label" key={value}>
            <button mix={group.mix.root(value)}>
              {group.indicator(value).present && (
                <span mix={group.mix.indicator(value)} />
              )}
            </button>
            {label}
          </label>
        ))}
      </div>
    </div>
  )
}

export { Example }
