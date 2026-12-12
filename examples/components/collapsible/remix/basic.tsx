import { ChevronDown } from "lucide"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const items = [
  { name: "Linen shirt", price: "$48.00" },
  { name: "Canvas tote", price: "$18.00" },
  { name: "Wool socks", price: "$18.00" },
]
function Example(handle: Handle) {
  const collapsible = createCollapsible(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div data-variant="card" mix={collapsible.mix.root()}>
      <button mix={collapsible.mix.trigger()}>
        <span data-slot="stack">
          <span>Order #4189</span>
          <span data-slot="hint">3 items, $84.00</span>
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {collapsible.panel().present ? (
        <div mix={collapsible.mix.panel()}>
          {items.map((item) => (
            <div data-slot="row" key={item.name}>
              <span>{item.name}</span>
              <span>{item.price}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { Example }
