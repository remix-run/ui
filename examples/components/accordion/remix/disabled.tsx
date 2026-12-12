import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
  const accordion = createAccordion(handle, { onChange: () => handle.update() })
  return () => (
    <div mix={accordion.mix.root()}>
      {items.map((item) => (
        <div
          key={item.value}
          mix={accordion.mix.item({
            value: item.value,
            disabled: item.disabled,
          })}
        >
          <h3 mix={accordion.mix.header({ value: item.value })}>
            <button mix={accordion.mix.trigger({ value: item.value })}>
              {item.label}
              <Icon icon={ChevronDown} />
            </button>
          </h3>
          {accordion.panel({ value: item.value }).present ? (
            <div mix={accordion.mix.panel({ value: item.value })}>
              {item.content}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export { Example }
