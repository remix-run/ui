import type { Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { Info } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const tip = createTooltip(handle, {
    toggleable: true,
    onPresent: () => handle.update(),
  })
  return () => (
    <div data-slot="row">
      <span data-slot="label">Storage</span>
      <button aria-label="About storage" data-size="sm" mix={tip.mix.trigger()}>
        <Icon icon={Info} />
      </button>
      {tip.content.present && (
        <div mix={tip.mix.content()}>Files in the trash still use storage.</div>
      )}
      <span data-slot="hint">12.4 of 15 GB used</span>
    </div>
  )
}

export { Example }
