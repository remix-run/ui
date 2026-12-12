import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl" mix={field.mix.root()}>
      <label mix={field.mix.label()}>سرعة الشحن</label>
      <div mix={[field.mix.control(), group.mix.group()]}>
        {speeds.map(({ value, label }) => (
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
