import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const items = [
  {
    value: "one",
    label: "Why animate the height?",
    content: "So the content below slides instead of jumping.",
  },
  {
    value: "two",
    label: "Where does the height come from?",
    content:
      "The panel measures itself and writes the result to a CSS variable while it animates.",
  },
  {
    value: "three",
    label: "Does it animate on first paint?",
    content: "No. Panels open on the server or on mount show at once.",
  },
]
function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    defaultValue: ["one"],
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
