import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const items = [
  {
    value: "shipping",
    label: "What are your shipping options?",
    content: [
      "We offer standard (5 to 7 days), express (2 to 3 days) and overnight shipping.",
      "Every order ships with tracking, and orders over $50 ship free.",
    ],
  },
  {
    value: "returns",
    label: "What is your return policy?",
    content: [
      "Return any unused item in its original packaging within 30 days. Refunds arrive within 5 to 7 business days.",
    ],
  },
  {
    value: "support",
    label: "How can I reach support?",
    content: [
      "Write to us by email or chat, or call us. We answer within 24 hours on business days.",
    ],
  },
]
function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    defaultValue: ["shipping"],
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
            <div mix={section.panel()}>
              {item.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
