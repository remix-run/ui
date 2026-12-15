import type { Handle } from "remix/component"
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
  })

  return () => {
    const salesGroup = select.group({ id: "sales" })
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Plan</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {plans.map((item) => {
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
            <div mix={select.separator()} />
            <div key={"sales"} mix={salesGroup}>
              <div mix={salesGroup.label()}>Contact sales</div>
              {sales.map((item) => {
                const option = salesGroup.item({
                  value: item.value,
                  label: item.label,
                  disabled: item.disabled,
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
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
