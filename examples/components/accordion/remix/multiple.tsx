import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={accordion.mix.root()}>
      {items.map((item) => (
        <div key={item.value} mix={accordion.mix.item({ value: item.value })}>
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
