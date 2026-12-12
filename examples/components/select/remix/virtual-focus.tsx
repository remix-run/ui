import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const priorities = [
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
  { value: "none", label: "No priority" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: priorities,
    virtualFocus: true,
    defaultValue: "none",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Priority</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {priorities.map((item) => (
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
