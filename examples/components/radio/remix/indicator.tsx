import type { Handle } from "remix/component"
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
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Theme</label>
        <div mix={group.group()}>
          <group.Context>
            {themes.map(({ value, label }) => (
              <label data-slot="label" key={value}>
                <button mix={group.root(value)}>
                  <span mix={group.indicator(value, { keepMounted: true })} />
                </button>
                {label}
              </label>
            ))}
          </group.Context>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
