import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"

function Example(handle: Handle) {
  const popover = createPopover(handle)
  const placement = { inline: true }

  return () => (
    <div data-slot="popover-frame">
      <div data-slot="popover-corner">
        <button mix={popover.trigger()}>Feedback</button>
        <div mix={popover.content(placement)}>
          <h2 mix={popover.title()}>Send feedback</h2>
          <p mix={popover.description()}>
            The panel sits in the corner box, above its trigger.
          </p>
          <div data-slot="row">
            <button mix={popover.close()}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
