import type { Handle } from "@remix-run/component"
import { createSwitch } from "@ui-sdk/remix/switch"
import { Moon, Sun } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const theme = createSwitch(handle, { onChange: () => handle.update() })
  return () => (
    <label data-slot="label">
      Dark mode
      <button mix={theme.mix.root()}>
        <span mix={theme.mix.thumb()}>
          <Icon icon={theme.thumb.checked ? Moon : Sun} />
        </span>
      </button>
    </label>
  )
}

export { Example }
