import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

import { createCheckbox } from "@ui-sdk/remix/checkbox"
const priorities = [
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
  { value: "none", label: "No priority" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const checkbox = createCheckbox(handle, {
    defaultChecked: true,
  })
  const select = createSelect(handle, {
    items: priorities,
    defaultValue: "medium",
  })

  return () => {
    const value = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <label data-slot="label">
            <button mix={checkbox}>
              <span mix={checkbox.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Align item with trigger
          </label>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Priority</label>
            <button mix={select.trigger()}>
              <span mix={value}>{value.state.label}</span>
              <Icon icon={ChevronDown} />
            </button>
            <div
              mix={select.content({
                alignItemWithTrigger: checkbox.state.checked === true,
              })}
            >
              {priorities.map((item) => {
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
      </div>
    )
  }
}

export { Example }
