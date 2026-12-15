import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Info } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createInput(handle)
  const tip = createTooltip(handle)

  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Webhook URL</label>
        <div data-slot="row" mix={tip.anchor()}>
          <input placeholder="https://" mix={input} />
          <button aria-label="About webhooks" mix={tip.trigger()}>
            <Icon icon={Info} />
          </button>
          <div mix={tip.content({ side: "bottom", align: "start" })}>
            We send a POST request here for every new order.
          </div>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
