import type { Handle } from "@remix-run/component"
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
  const { label, description, defaultChecked } = handle.props
  const field = createField(handle)
  const setting = createSwitch(handle, { defaultChecked })

  return () => (
    <div data-variant="card" mix={field.mix.root()}>
      <div data-slot="stack">
        <label mix={field.mix.label()}>{label}</label>
        <p mix={field.mix.description()}>{description}</p>
      </div>
      <button mix={[field.mix.control(), setting.mix.root()]}>
        <span mix={setting.mix.thumb()} />
      </button>
    </div>
  )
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
