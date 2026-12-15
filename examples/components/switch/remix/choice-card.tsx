import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSwitch } from "@ui-sdk/remix/switch"

const settings = [
  {
    label: "Public profile",
    description: "Anyone can see your name and photo.",
    defaultChecked: false,
  },
  {
    label: "Show activity status",
    description: "Teammates can see when you're online.",
    defaultChecked: true,
  },
]

function Setting(handle: Handle<(typeof settings)[number]>) {
  const field = createField(handle)
  const setting = createSwitch(handle, {
    defaultChecked: handle.props.defaultChecked,
  })

  return () => {
    const { label, description } = handle.props
    return (
      <div data-variant="card" mix={field}>
        <field.Context>
          <div data-slot="stack">
            <label mix={field.label()}>{label}</label>
            <p mix={field.description()}>{description}</p>
          </div>
          <button mix={setting}>
            <span mix={setting.thumb()} />
          </button>
        </field.Context>
      </div>
    )
  }
}

function Example() {
  return () => (
    <div data-slot="stack">
      {settings.map((setting) => (
        <Setting key={setting.label} {...setting} />
      ))}
    </div>
  )
}

export { Example }
