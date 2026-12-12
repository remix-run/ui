import type { Handle } from "@remix-run/component"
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
  const { label, description, items, ...options } = handle.props
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    ...options,
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{label}</label>
      <p mix={field.mix.description()}>{description}</p>
      <div mix={[field.mix.control(), group.mix.group()]}>
        {items.map(({ value, label, disabled }) => (
          <label data-slot="label" key={value}>
            <button mix={group.mix.root(value, { disabled })}>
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
