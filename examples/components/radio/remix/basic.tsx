import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Shipping speed</label>
      <div mix={[field.mix.control(), speed.mix.group()]}>
        {speeds.map(({ value, label }) => (
          <label data-slot="label" key={value}>
            <button mix={speed.mix.root(value)}>
              {speed.indicator(value).present && (
                <span mix={speed.mix.indicator(value)} />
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
