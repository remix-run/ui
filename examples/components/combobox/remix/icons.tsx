import { type Handle } from "remix/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import {
  ArrowRight,
  Check,
  ChevronDown,
  Circle,
  CircleCheck,
  CircleX,
} from "lucide"
import { Icon } from "../../../shared/remix/icon"

const statuses = [
  { value: "backlog", label: "Backlog", icon: Circle },
  {
    value: "in-progress",
    label: "In progress",
    icon: ArrowRight,
    mirror: true,
  },
  { value: "done", label: "Done", icon: CircleCheck },
  { value: "canceled", label: "Canceled", icon: CircleX },
]

function Example(handle: Handle) {
  const combobox = createCombobox(handle)

  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.label()}>Status</label>
        <div data-slot="row" mix={combobox.anchor()}>
          <span mix={combobox.valueIcon()} />
          <input placeholder="Select a status" mix={combobox.input()} />
          <button aria-label="Show statuses" mix={combobox.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      <div mix={combobox.content()}>
        <div mix={combobox.empty()}>No statuses found.</div>
        <div mix={combobox.list()}>
          {statuses.map(({ value, label, icon, mirror }) => {
            const option = combobox.item({ value, label })
            return (
              <div key={value} mix={option}>
                <span mix={option.icon({ mirror })}>
                  <Icon icon={icon} />
                </span>
                <span mix={option.text({ text: label })}>{label}</span>
                <span mix={option.indicator()}>
                  <Icon icon={Check} />
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export { Example }
