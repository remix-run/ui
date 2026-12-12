import { ref, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Info } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createInput(handle)
  const tip = createTooltip(handle, { onPresent: () => handle.update() })
  let row: HTMLDivElement | undefined
  const rowRef = ref((element: HTMLDivElement) => {
    row = element
  })

  return () => {
    const placement = { anchor: row, side: "bottom", align: "start" } as const
    return (
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Webhook URL</label>
        <div data-slot="row" mix={rowRef}>
          <input
            placeholder="https://"
            mix={[field.mix.control(), input.mix.root()]}
          />
          <button aria-label="About webhooks" mix={tip.mix.trigger()}>
            <Icon icon={Info} />
          </button>
          {tip.content(placement).present && (
            <div mix={tip.mix.content(placement)}>
              We send a POST request here for every new order.
            </div>
          )}
        </div>
      </div>
    )
  }
}

export { Example }
