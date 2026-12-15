import type { Handle } from "remix/component"
import { createListbox, type ListData } from "@ui-sdk/remix/listbox"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const plans = [
  { value: { id: "hobby", price: 0 }, label: "Hobby" },
  { value: { id: "pro", price: 20 }, label: "Pro" },
  { value: { id: "team", price: 50 }, label: "Team" },
  {
    value: { id: "enterprise", price: 200 },
    label: "Enterprise",
    disabled: true,
  },
] satisfies ListData<{ id: string; price: number }>

function Example(handle: Handle) {
  const log = getLog(handle)
  const listbox = createListbox(handle, {
    items: plans,
    defaultValue: plans[1].value,
    onValueChange(plan) {
      log(plan ? `${plan.id}, $${plan.price} a month` : "No plan")
    },
    itemToValue: (plan) => plan.id,
    isItemEqualToValue: (plan, selected) => plan.id === selected.id,
  })

  return () => (
    <div aria-label="Plan" mix={listbox}>
      {plans.map((plan) => {
        const option = listbox.item({
          value: plan.value,
          disabled: plan.disabled,
        })
        return (
          <div key={plan.value.id} mix={option}>
            {plan.label}
            <span mix={option.indicator()}>
              <Icon icon={Check} />
            </span>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
