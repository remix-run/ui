import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect, type ListData } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
]

const sales = [
  { value: "enterprise", label: "Enterprise" },
  { value: "education", label: "Education", disabled: true },
]

const items: ListData = [
  ...plans,
  { type: "separator" },
  { type: "group", label: "Contact sales", items: sales },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items,
    defaultValue: "pro",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Plan</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>{select.value.label}</span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {plans.map((item) => (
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
          <div mix={select.mix.separator()} />
          <div key={"sales"} mix={select.mix.group({ id: "sales" })}>
            <div mix={select.mix.groupLabel({ id: "sales", group: "sales" })}>
              Contact sales
            </div>
            {sales.map((item) => (
              <div
                key={item.value}
                mix={select.mix.item({
                  value: item.value,
                  label: item.label,
                  disabled: item.disabled,
                  group: "sales",
                })}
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
        </div>
      )}
    </div>
  )
}

export { Example }
