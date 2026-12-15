import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const items = [
  {
    value: "overview",
    label: "Overview",
    content: "A summary of the project, its goals and its owners.",
  },
  {
    value: "timeline",
    label: "Timeline",
    content: "Kickoff in March, beta in June and launch in September.",
  },
  {
    value: "budget",
    label: "Budget",
    content: "Approved for two engineers and one designer for six months.",
  },
]
function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    collapsible: false,
    defaultValue: ["overview"],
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
