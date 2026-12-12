import type { Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Archive } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const tip = createTooltip(handle, {
    onPresent: () => handle.update(),
    onOpenChange: (open) => log(open ? "Opening" : "Closing"),
    onOpenChangeComplete: (open) => log(open ? "Open" : "Closed"),
  })
  return () => (
    <>
      <button aria-label="Archive" mix={tip.mix.trigger()}>
        <Icon icon={Archive} />
      </button>
      {tip.content.present && <div mix={tip.mix.content()}>Archive</div>}
    </>
  )
}

export { Example }
