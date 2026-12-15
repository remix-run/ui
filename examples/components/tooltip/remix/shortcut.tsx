import { on, type Handle } from "remix/component"
import { createShortcut } from "@ui-sdk/remix/shortcuts"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Save } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const saved = () => log("Saved")
  const shared = () => log("Shared")
  createShortcut(handle, "mod+s", saved)
  createShortcut(handle, "mod+shift+e", shared)
  const save = createTooltip(handle, {
    shortcut: "mod+s",
  })
  const share = createTooltip(handle, {
    shortcut: "mod+shift+e",
  })

  return () => (
    <div data-slot="row">
      <button aria-label="Save" mix={[save.trigger(), on("click", saved)]}>
        <Icon icon={Save} />
      </button>
      <div mix={save.content()}>
        Save <kbd mix={save.shortcut()} />
      </div>
      <button mix={[share.trigger(), on("click", shared)]}>Share</button>
      <div mix={share.content()}>
        Share with your team <kbd mix={share.shortcut()} />
      </div>
    </div>
  )
}

export { Example }
