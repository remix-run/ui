import { ChevronDown } from "lucide"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const items = [
  { name: "Linen shirt", price: "$48.00" },
  { name: "Canvas tote", price: "$18.00" },
  { name: "Wool socks", price: "$18.00" },
]
function Example(handle: Handle) {
  const collapsible = createCollapsible(handle)
  return () => (
    <div data-variant="card" mix={collapsible}>
      <button mix={collapsible.trigger()}>
        <span data-slot="stack">
          <span>Order #4189</span>
          <span data-slot="hint">3 items, $84.00</span>
        </span>
        <Icon icon={ChevronDown} />
      </button>
      <div mix={collapsible.panel()}>
        {items.map((item) => (
          <div data-slot="row" key={item.name}>
            <span>{item.name}</span>
            <span>{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export { Example }
