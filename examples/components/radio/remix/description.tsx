import type { Handle } from "@remix-run/component"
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
  const { group, value, label, description } = handle.props
  const field = createField(handle)

  return () => (
    <div mix={field.mix.root()}>
      <button mix={[field.mix.control(), group.mix.root(value)]}>
        {group.indicator(value).present && (
          <span mix={group.mix.indicator(value)} />
        )}
      </button>
      <div data-slot="stack">
        <label mix={field.mix.label()}>{label}</label>
        <p mix={field.mix.description()}>{description}</p>
      </div>
    </div>
  )
}

function Example(handle: Handle) {
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    defaultValue: "daily",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Email notifications</label>
      <div mix={[field.mix.control(), group.mix.group()]}>
        {frequencies.map((frequency) => (
          <Frequency key={frequency.value} group={group} {...frequency} />
        ))}
      </div>
    </div>
  )
}

export { Example }
