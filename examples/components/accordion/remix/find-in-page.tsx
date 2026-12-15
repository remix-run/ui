import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const items = [
  {
    value: "fruit",
    label: "Which fruit do you stock?",
    content: "Apples, pears, mangoes and, in summer, pineapple.",
  },
  {
    value: "organic",
    label: "Is it organic?",
    content: "Everything we stock is certified organic.",
  },
  {
    value: "delivery",
    label: "When do you deliver?",
    content: "Every weekday morning before 10.",
  },
]
function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    hiddenUntilFound: true,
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
