import type { Handle } from "remix/component"
import { createToggle } from "@ui-sdk/remix/toggle"
import { Heart } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const favorite = createToggle(handle)
  return () => {
    const root = favorite.root()
    return (
      <button aria-label="Favorite" mix={root}>
        <span mix={favorite.icon()}>
          <Icon
            icon={Heart}
            fill={root.state.pressed ? "currentColor" : "none"}
          />
        </span>
      </button>
    )
  }
}

export { Example }
