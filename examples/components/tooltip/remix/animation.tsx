import type { Handle } from "remix/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Archive } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const tip = createTooltip(handle, {
    onOpenChange: (open) => log(open ? "Opening" : "Closing"),
    onOpenChangeComplete: (open) => log(open ? "Open" : "Closed"),
  })
  return () => (
    <>
      <button aria-label="Archive" mix={tip.trigger()}>
        <Icon icon={Archive} />
      </button>
      <div mix={tip.content()}>Archive</div>
    </>
  )
}

export { Example }
