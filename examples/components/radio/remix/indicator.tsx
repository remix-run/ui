import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    defaultValue: "system",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Theme</label>
      <div mix={[field.mix.control(), group.mix.group()]}>
        {themes.map(({ value, label }) => (
          <label data-slot="label" key={value}>
            <button mix={group.mix.root(value)}>
              <span mix={group.mix.indicator(value, { keepMounted: true })} />
            </button>
            {label}
          </label>
        ))}
      </div>
    </div>
  )
}

export { Example }
