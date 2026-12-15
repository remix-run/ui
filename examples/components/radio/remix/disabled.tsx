import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup, type RadioGroupOptions } from "@ui-sdk/remix/radio"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]

const backups = [
  { value: "hourly", label: "Hourly", disabled: true },
  { value: "daily", label: "Daily", disabled: false },
  { value: "weekly", label: "Weekly", disabled: false },
]

function Setting(
  handle: Handle<
    RadioGroupOptions & {
      label: string
      description: string
      items: { value: string; label: string; disabled?: boolean }[]
    }
  >
) {
  const {
    label: _label,
    description: _description,
    items: _items,
    ...initial
  } = handle.props
  const field = createField(handle)
  const group = createRadioGroup(handle, initial)

  return () => {
    const { label, description, items, ...options } = handle.props
    group.setOptions(options)
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <p mix={field.description()}>{description}</p>
          <div mix={group.group()}>
            <group.Context>
              {items.map(({ value, label, disabled }) => {
                return (
                  <label data-slot="label" key={value}>
                    <button mix={group.root(value, { disabled })}>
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
}

function Example() {
  return () => (
    <div data-slot="stack">
      <Setting
        label="Theme"
        description="Set by your organization."
        defaultValue="light"
        items={themes}
        disabled
      />
      <Setting
        label="Backups"
        description="Hourly backups need the Pro plan."
        defaultValue="daily"
        items={backups}
      />
    </div>
  )
}

export { Example }
