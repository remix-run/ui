import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSegmentedControl } from "@ui-sdk/remix/segmented-control"

const views = [
  { value: "list", label: "List" },
  { value: "grid", label: "Grid" },
  { value: "board", label: "Board" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const control = createSegmentedControl(handle, { defaultValue: "list" })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>View</label>
      <div mix={[field.mix.control(), control.mix.root()]}>
        <span mix={control.mix.indicator()} />
        {views.map(({ value, label }) => (
          <button key={value} mix={control.mix.item(value)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export { Example }
