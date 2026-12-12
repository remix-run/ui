import { on, type Handle } from "@remix-run/component"
import { useShortcut } from "@ui-sdk/remix/shortcuts"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Save } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const saved = () => log("Saved")
  const shared = () => log("Shared")
  useShortcut(handle, "mod+s", saved)
  useShortcut(handle, "mod+shift+e", shared)
  const save = createTooltip(handle, {
    shortcut: "mod+s",
    onPresent: () => handle.update(),
  })
  const share = createTooltip(handle, {
    shortcut: "mod+shift+e",
    onPresent: () => handle.update(),
  })

  return () => (
    <div data-slot="row">
      <button aria-label="Save" mix={[save.mix.trigger(), on("click", saved)]}>
        <Icon icon={Save} />
      </button>
      {save.content.present && (
        <div mix={save.mix.content()}>
          Save <kbd mix={save.mix.shortcut()} />
        </div>
      )}
      <button mix={[share.mix.trigger(), on("click", shared)]}>Share</button>
      {share.content.present && (
        <div mix={share.mix.content()}>
          Share with your team <kbd mix={share.mix.shortcut()} />
        </div>
      )}
    </div>
  )
}

export { Example }
