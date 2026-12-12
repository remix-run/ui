import { type Handle } from "@remix-run/component"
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
  const combobox = createCombobox(handle, { onChange: () => handle.update() })
  const anchor = `${handle.id}-status`

  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Status</label>
        <div data-slot="row" id={anchor}>
          <span mix={combobox.mix.valueIcon()} />
          <input placeholder="Select a status" mix={combobox.mix.input()} />
          <button aria-label="Show statuses" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content.present && (
        <div mix={combobox.mix.content({ anchor: `[id="${anchor}"]` })}>
          <div mix={combobox.mix.empty()}>No statuses found.</div>
          <div mix={combobox.mix.list()}>
            {statuses.map(({ value, label, icon, mirror }) => {
              const part = { item: combobox.api.internal.keyOf(value) }
              return (
                <div key={value} mix={combobox.mix.item({ value, label })}>
                  <span mix={combobox.mix.itemIcon({ ...part, mirror })}>
                    <Icon icon={icon} />
                  </span>
                  <span mix={combobox.mix.itemText({ ...part, text: label })}>
                    {label}
                  </span>
                  {combobox.itemIndicator(part).present && (
                    <span mix={combobox.mix.itemIndicator(part)}>
                      <Icon icon={Check} />
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
