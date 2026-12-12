import type { Handle } from "@remix-run/component"
import { createToggle } from "@ui-sdk/remix/toggle"
import { Star } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const favorite = createToggle(handle)
  return () => (
    <div data-slot="card">
      <div data-slot="stack">
        <h3>Q3 Roadmap</h3>
        <p data-slot="hint">Edited by Hollis Grant</p>
      </div>
      <button aria-label="Star" mix={favorite.mix.root()}>
        <span data-variant="fill" mix={favorite.mix.icon()}>
          <Icon icon={Star} />
        </span>
      </button>
    </div>
  )
}

export { Example }
