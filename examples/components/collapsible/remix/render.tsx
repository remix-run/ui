import type { Handle } from "remix/component"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const updates = [
  { label: "Out for delivery", time: "07:40" },
  { label: "Arrived at the local depot", time: "05:12" },
  { label: "Left the sorting center", time: "Wed 21:03" },
]

function Example(handle: Handle) {
  const tracking = createCollapsible(handle)

  return () => {
    const trigger = tracking.trigger()
    return (
      <div data-variant="card" mix={tracking}>
        <h3>
          <button mix={trigger}>
            <span data-slot="stack">
              <span>Track parcel</span>
              <span data-slot="hint">
                {trigger.state.open ? "3 updates" : "Arrives Thursday"}
              </span>
            </span>
            <Icon icon={ChevronDown} />
          </button>
        </h3>
        <ol mix={tracking.panel()}>
          {updates.map((update) => (
            <li data-slot="row" key={update.label}>
              <span>{update.label}</span>
              <span>{update.time}</span>
            </li>
          ))}
        </ol>
      </div>
    )
  }
}

export { Example }
