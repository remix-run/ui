import type { Handle } from "remix/component"
import { createSwitch } from "@ui-sdk/remix/switch"
import { Moon, Sun } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const theme = createSwitch(handle)
  return () => {
    const thumb = theme.thumb()
    return (
      <label data-slot="label">
        Dark mode
        <button mix={theme}>
          <span mix={thumb}>
            <Icon icon={thumb.state.checked ? Moon : Sun} />
          </span>
        </button>
      </label>
    )
  }
}

export { Example }
