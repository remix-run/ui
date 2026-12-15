import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSegmentedControl } from "@ui-sdk/remix/segmented-control"

const views = [
  { value: "top", label: "Top" },
  { value: "middle", label: "Middle" },
  { value: "bottom", label: "Bottom" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const control = createSegmentedControl(handle, {
    orientation: "vertical",
    defaultValue: "middle",
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Vertical alignment</label>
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
