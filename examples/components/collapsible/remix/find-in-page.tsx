import { ChevronDown } from "lucide"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const collapsible = createCollapsible(handle)
  return () => (
    <div data-variant="card" mix={collapsible}>
      <button mix={collapsible.trigger()}>
        <span data-slot="stack">
          <span>Ingredients</span>
          <span data-slot="hint">Morning buns, makes 12</span>
        </span>
        <Icon icon={ChevronDown} />
      </button>
      <div mix={collapsible.panel({ hiddenUntilFound: true })}>
        <p>
          Flour, butter, brown sugar, eggs, a pinch of cardamom and sea salt.
        </p>
      </div>
    </div>
  )
}

export { Example }
