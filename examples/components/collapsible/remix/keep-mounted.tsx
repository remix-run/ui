import { ChevronDown } from "lucide"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const collapsible = createCollapsible(handle, {
    onChange: () => handle.update(),
  })
  const field = createField(handle)
  const textarea = createTextarea(handle, { onChange: () => handle.update() })
  return () => (
    <div data-variant="card" mix={collapsible.mix.root()}>
      <button mix={collapsible.mix.trigger()}>
        <span data-slot="stack">
          <span>Add a delivery note</span>
          <span data-slot="hint">Optional, for the courier</span>
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {collapsible.panel({ keepMounted: true }).present ? (
        <div mix={collapsible.mix.panel({ keepMounted: true })}>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Delivery note</label>
            <textarea
              placeholder="Leave it with the front desk…"
              mix={[field.mix.control(), textarea.mix.root()]}
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
