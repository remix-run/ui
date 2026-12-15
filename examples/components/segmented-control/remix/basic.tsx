import type { Handle } from "remix/component"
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
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>View</label>
        <div mix={control}>
          <span mix={control.indicator()} />
          {views.map(({ value, label }) => (
            <button key={value} mix={control.item(value)}>
              {label}
            </button>
          ))}
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
