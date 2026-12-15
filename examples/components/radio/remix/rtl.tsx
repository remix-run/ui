import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

const speeds = [
  { value: "standard", label: "عادي" },
  { value: "express", label: "سريع" },
  { value: "overnight", label: "خلال ليلة" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    defaultValue: "express",
  })
  return () => (
    <div dir="rtl" mix={field}>
      <field.Context>
        <label mix={field.label()}>سرعة الشحن</label>
        <div mix={group.group()}>
          <group.Context>
            {speeds.map(({ value, label }) => {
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
