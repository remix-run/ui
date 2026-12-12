import { ChevronDown } from "lucide"
import { createAccordion } from "@ui-sdk/remix/accordion"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
