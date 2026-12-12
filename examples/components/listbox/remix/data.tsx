import type { Handle } from "@remix-run/component"
import { createListbox, type ListData } from "@ui-sdk/remix/listbox"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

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
  const log = useLog(handle)
  const listbox = createListbox(handle, {
    items: plans,
    defaultValue: plans[1].value,
    onValueChange(plan) {
      log(plan ? `${plan.id}, $${plan.price} a month` : "No plan")
    },
    itemToValue: (plan) => plan.id,
    isItemEqualToValue: (plan, selected) => plan.id === selected.id,
    onChange: () => handle.update(),
  })

  return () => (
    <div aria-label="Plan" mix={listbox.mix.root()}>
      {plans.map((plan) => {
        const item = listbox.api.internal.keyOf(plan.value)
        return (
          <div
            key={item}
            mix={listbox.mix.item({
              value: plan.value,
              disabled: plan.disabled,
            })}
          >
            {plan.label}
            {listbox.itemIndicator({ item }).present && (
              <span mix={listbox.mix.itemIndicator({ item })}>
                <Icon icon={Check} />
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

export { Example }
