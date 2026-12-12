import type { Handle } from "@remix-run/component"
import { createFieldSet } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

const periods = [
  { value: "monthly", label: "Monthly", price: "$12 per month" },
  { value: "yearly", label: "Yearly", price: "$120 per year" },
]

function Example(handle: Handle) {
  const id = handle.id
  const field = createFieldSet(handle)
  const group = createRadioGroup(handle, {
    defaultValue: "monthly",
    onPresent: () => handle.update(),
  })

  return () => (
    <fieldset mix={field.mix.set()}>
      <legend id={`${id}-legend`} mix={field.mix.legend()}>
        Billing period
      </legend>
      <p id={`${id}-description`} data-slot="description">
        Yearly billing gets you two months free.
      </p>
      <div
        aria-labelledby={`${id}-legend`}
        aria-describedby={`${id}-description`}
        mix={group.mix.group()}
      >
        {periods.map(({ value, label, price }) => (
          <label data-slot="label" key={value}>
            <button mix={group.mix.root(value)}>
              {group.indicator(value).present && (
                <span mix={group.mix.indicator(value)} />
              )}
            </button>
            {label}
            <span data-slot="hint">({price})</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export { Example }
