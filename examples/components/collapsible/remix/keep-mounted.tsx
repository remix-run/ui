import { ChevronDown } from "lucide"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { Icon } from "../../../shared/remix/icon"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const collapsible = createCollapsible(handle)
  const field = createField(handle)
  const textarea = createTextarea(handle)
  return () => {
    const panel = collapsible.panel({ keepMounted: true })
    return (
      <div data-variant="card" mix={collapsible}>
        <button mix={collapsible.trigger()}>
          <span data-slot="stack">
            <span>Add a delivery note</span>
            <span data-slot="hint">Optional, for the courier</span>
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {panel.present ? (
          <div mix={panel}>
            <div mix={field}>
              <field.Context>
                <label mix={field.label()}>Delivery note</label>
                <textarea
                  placeholder="Leave it with the front desk…"
                  mix={textarea}
                />
              </field.Context>
            </div>
          </div>
        ) : null}
      </div>
    )
  }
}

export { Example }
