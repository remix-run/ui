import type { Handle } from "@remix-run/component"
import { createToggle } from "@ui-sdk/remix/toggle"
import { Heart } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const favorite = createToggle(handle, { onChange: () => handle.update() })
  return () => (
    <button aria-label="Favorite" mix={favorite.mix.root()}>
      <span mix={favorite.mix.icon()}>
        <Icon
          icon={Heart}
          fill={favorite.root.pressed ? "currentColor" : "none"}
        />
      </span>
    </button>
  )
}

export { Example }
