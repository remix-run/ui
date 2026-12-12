import { ChevronDown } from "lucide"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const collapsible = createCollapsible(handle, {
    onChange: () => handle.update(),
  })
  return () => (
    <div data-variant="card" mix={collapsible.mix.root()}>
      <button mix={collapsible.mix.trigger()}>
        <span data-slot="stack">
          <span>Ingredients</span>
          <span data-slot="hint">Morning buns, makes 12</span>
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {collapsible.panel({ hiddenUntilFound: true }).present ? (
        <div mix={collapsible.mix.panel({ hiddenUntilFound: true })}>
          <p>
            Flour, butter, brown sugar, eggs, a pinch of cardamom and sea salt.
          </p>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
