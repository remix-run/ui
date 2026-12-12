import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const popover = createPopover(handle, {
    onOpenChange: (open) => log(open ? "Opening" : "Closing"),
    onOpenChangeComplete: (open) => log(open ? "Open" : "Closed"),
    onPresent: () => handle.update(),
  })
  const placement = { keepMounted: true }

  return () => (
    <>
      <button mix={popover.mix.trigger()}>What's New</button>
      {popover.content(placement).present && (
        <div mix={popover.mix.content(placement)}>
          <h2 mix={popover.mix.title()}>What's new</h2>
          <p mix={popover.mix.description()}>
            Comments now support threads and reactions.
          </p>
          <div data-slot="row">
            <button data-variant="solid" mix={popover.mix.close()}>
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
