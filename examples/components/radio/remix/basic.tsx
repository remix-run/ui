import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

const speeds = [
  { value: "standard", label: "Standard" },
  { value: "express", label: "Express" },
  { value: "overnight", label: "Overnight" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const speed = createRadioGroup(handle, {
    defaultValue: "standard",
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Shipping speed</label>
        <div mix={speed.group()}>
          <speed.Context>
            {speeds.map(({ value, label }) => {
              return (
                <label data-slot="label" key={value}>
                  <button mix={speed.root(value)}>
                    <span mix={speed.indicator(value)} />
                  </button>
                  {label}
                </label>
              )
            })}
          </speed.Context>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
