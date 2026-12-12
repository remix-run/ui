import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
