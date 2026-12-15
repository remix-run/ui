import type { Handle } from "remix/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Bookmark } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const tip = createTooltip(handle, {
    defaultOpen: true,
  })
  return () => (
    <>
      <button aria-label="Add to library" mix={tip.trigger()}>
        <Icon icon={Bookmark} />
      </button>
      <div mix={tip.content()}>Add to library</div>
    </>
  )
}

export { Example }
