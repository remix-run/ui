import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const popover = createPopover(handle, {
    onOpenChange: (open) => log(open ? "Opening" : "Closing"),
    onOpenChangeComplete: (open) => log(open ? "Open" : "Closed"),
  })
  const placement = { keepMounted: true }

  return () => (
    <>
      <button mix={popover.trigger()}>What's New</button>
      <div mix={popover.content(placement)}>
        <h2 mix={popover.title()}>What's new</h2>
        <p mix={popover.description()}>
          Comments now support threads and reactions.
        </p>
        <div data-slot="row">
          <button data-variant="solid" mix={popover.close()}>
            Got It
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
