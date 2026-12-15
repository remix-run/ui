import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

const frequencies = [
  { value: "instant", label: "Instantly", description: "An email right away." },
  {
    value: "daily",
    label: "Daily digest",
    description: "One email each morning.",
  },
  {
    value: "weekly",
    label: "Weekly digest",
    description: "A summary every Monday.",
  },
]

function Frequency(
  handle: Handle<
    (typeof frequencies)[number] & {
      group: ReturnType<typeof createRadioGroup>
    }
  >
) {
  const field = createField(handle)

  return () => {
    const { group, value, label, description } = handle.props
    return (
      <div mix={field}>
        <field.Context>
          <button mix={group.root(value)}>
            <span mix={group.indicator(value)} />
          </button>
          <div data-slot="stack">
            <label mix={field.label()}>{label}</label>
            <p mix={field.description()}>{description}</p>
          </div>
        </field.Context>
      </div>
    )
  }
}

function Example(handle: Handle) {
  const field = createField(handle)
  const group = createRadioGroup<string>(handle, {
    defaultValue: "daily",
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Email notifications</label>
        <div mix={group.group()}>
          <group.Context>
            {frequencies.map((frequency) => (
              <Frequency key={frequency.value} group={group} {...frequency} />
            ))}
          </group.Context>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
