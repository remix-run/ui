import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"

function Example(handle: Handle) {
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  const placement = { inline: true }

  return () => (
    <div data-slot="popover-frame">
      <div data-slot="popover-corner">
        <button mix={popover.mix.trigger()}>Feedback</button>
        {popover.content(placement).present && (
          <div mix={popover.mix.content(placement)}>
            <h2 mix={popover.mix.title()}>Send feedback</h2>
            <p mix={popover.mix.description()}>
              The panel sits in the corner box, above its trigger.
            </p>
            <div data-slot="row">
              <button mix={popover.mix.close()}>Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export { Example }
