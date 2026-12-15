import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const items = [
  {
    value: "notifications",
    label: "Notification settings",
    content: "Choose what we email you about, and how often.",
  },
  {
    value: "privacy",
    label: "Privacy and security",
    content: "Turn on two-factor authentication and review signed-in devices.",
  },
  {
    value: "billing",
    label: "Billing and subscription",
    content: "Update your payment method and download past invoices.",
  },
]
function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    multiple: true,
    defaultValue: ["notifications"],
  })
  return () => (
    <div mix={accordion}>
      {items.map((item) => {
        const section = accordion.item({ value: item.value })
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
