import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createSegmentedControl,
  type SegmentedControlOptions,
} from "@ui-sdk/remix/segmented-control"
import { useLog } from "../../../shared/remix/log"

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
  const { label, description, items, ...options } = handle.props
  const field = createField(handle)
  const setting = createSegmentedControl(handle, options)
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{label}</label>
      <div mix={[field.mix.control(), setting.mix.root()]}>
        <span mix={setting.mix.indicator()} />
        {items.map(({ value, label }) => (
          <button key={value} mix={setting.mix.item(value)}>
            {label}
          </button>
        ))}
        {items.map(({ value }) => (
          <input key={value} mix={setting.mix.input(value)} />
        ))}
      </div>
      {description && <p mix={field.mix.description()}>{description}</p>}
    </div>
  )
}

function Example(handle: Handle) {
  const log = useLog(handle)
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
