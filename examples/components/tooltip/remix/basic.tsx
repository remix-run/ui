import type { Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Bookmark } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const tip = createTooltip(handle, {
    defaultOpen: true,
    onPresent: () => handle.update(),
  })
  return () => (
    <>
      <button aria-label="Add to library" mix={tip.mix.trigger()}>
        <Icon icon={Bookmark} />
      </button>
      {tip.content.present && <div mix={tip.mix.content()}>Add to library</div>}
    </>
  )
}

export { Example }
