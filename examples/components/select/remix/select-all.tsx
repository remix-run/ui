import type { Handle } from "@remix-run/component"
import { selectAllKey } from "@ui-sdk/core/renderer"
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
  const selectAll = { id: selectAllKey() }
  const field = createField(handle)
  const select = createSelect(handle, {
    multiple: true,
    items: regions,
    defaultValue: ["us-east", "europe", "asia-pacific"],
    placeholder: "Select regions",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Regions</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value({
            maxLabels: 2,
            getMoreLabel: (count) => `${count} more`,
          }).label || "Select regions"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          <div mix={select.mix.selectAll(selectAll)}>
            Select all
            {select.selectAll(selectAll).checked && <Icon icon={Check} />}
            {select.selectAll(selectAll).indeterminate && <Icon icon={Minus} />}
          </div>
          <div mix={select.mix.separator()} />
          {regions.map((item) => (
            <div
              key={item.value}
              mix={select.mix.item({ value: item.value, label: item.label })}
            >
              {item.label}
              {select.itemIndicator({
                id: item.value,
                item: item.value,
              }).present && (
                <span
                  mix={select.mix.itemIndicator({
                    id: item.value,
                    item: item.value,
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { Example }
