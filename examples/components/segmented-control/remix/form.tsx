import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createSegmentedControl,
  type SegmentedControlOptions,
} from "@ui-sdk/remix/segmented-control"
import { getLog } from "../../../shared/remix/log"

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]

const densities = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
]

function Setting(
  handle: Handle<
    SegmentedControlOptions & {
      label: string
      description?: string
      items: { value: string; label: string }[]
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
  const setting = createSegmentedControl(handle, initial)
  return () => {
    const { label, description, items, ...options } = handle.props
    setting.setOptions(options)
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <div mix={setting}>
            <span mix={setting.indicator()} />
            {items.map(({ value, label }) => (
              <button key={value} mix={setting.item(value)}>
                {label}
              </button>
            ))}
            <setting.FormInput values={items} />
          </div>
          {description && <p mix={field.description()}>{description}</p>}
        </field.Context>
      </div>
    )
  }
}

function Example(handle: Handle) {
  const log = getLog(handle)
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        log(`Saved theme=${data.get("theme")}, density=${data.get("density")}`)
      })}
    >
      <Setting
        name="theme"
        label="Theme"
        required
        defaultValue="system"
        items={themes}
        description="System follows your device's setting."
      />
      <Setting
        name="density"
        label="Density"
        defaultValue="comfortable"
        items={densities}
      />
      <div data-slot="row">
        <button type="submit" data-variant="solid">
          Save
        </button>
        <button type="reset">Reset</button>
      </div>
    </form>
  )
}

export { Example }
