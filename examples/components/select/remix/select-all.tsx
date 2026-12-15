import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown, Minus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const regions = [
  { value: "us-east", label: "US East" },
  { value: "us-west", label: "US West" },
  { value: "europe", label: "Europe" },
  { value: "asia-pacific", label: "Asia Pacific" },
  { value: "south-america", label: "South America" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    multiple: true,
    items: regions,
    defaultValue: ["us-east", "europe", "asia-pacific"],
    placeholder: "Select regions",
  })

  const all = select.selectAll()
  const value = select.value({
    maxLabels: 2,
    getMoreLabel: (count) => `${count} more`,
  })

  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Regions</label>
        <button mix={select.trigger()}>
          <span mix={value}>{value.state.label || "Select regions"}</span>
          <Icon icon={ChevronDown} />
        </button>
        <div mix={select.content()}>
          <div mix={all}>
            Select all
            {all.state.checked && <Icon icon={Check} />}
            {all.state.indeterminate && <Icon icon={Minus} />}
          </div>
          <div mix={select.separator()} />
          {regions.map((item) => {
            const option = select.item({
              value: item.value,
              label: item.label,
            })
            return (
              <div key={item.value} mix={option}>
                {item.label}
                <span mix={option.indicator()}>
                  <Icon icon={Check} />
                </span>
              </div>
            )
          })}
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
