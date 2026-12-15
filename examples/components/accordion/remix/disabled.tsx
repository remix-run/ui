import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const items = [
  {
    value: "access",
    label: "Can I access my account history?",
    content:
      "Yes. Every order and payment from the last five years is in your account.",
  },
  {
    value: "premium",
    label: "Premium feature information",
    content:
      "Premium includes priority support and early access to new features.",
    disabled: true,
  },
  {
    value: "email",
    label: "How do I update my email address?",
    content:
      "Open Settings, then Account, and change it there. We'll send a confirmation link.",
  },
]
function Example(handle: Handle) {
  const accordion = createAccordion(handle)
  return () => (
    <div mix={accordion}>
      {items.map((item) => {
        const section = accordion.item({
          value: item.value,
          disabled: item.disabled,
        })
        return (
          <div key={item.value} mix={section}>
            <h3 mix={section.header()}>
              <button mix={section.trigger()}>
                {item.label}
                <Icon icon={ChevronDown} />
              </button>
            </h3>
            <div mix={section.panel()}>{item.content}</div>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
