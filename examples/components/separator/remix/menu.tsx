import type { Handle } from "remix/component"
import { createSeparator } from "@ui-sdk/remix/separator"

function Example(handle: Handle) {
  const first = createSeparator(handle, { orientation: "vertical" })
  const second = createSeparator(handle, { orientation: "vertical" })
  return () => (
    <div data-slot="row">
      <div data-slot="stack">
        <span>24</span>
        <span data-slot="hint">Projects</span>
      </div>
      <div mix={first} />
      <div data-slot="stack">
        <span>1,280</span>
        <span data-slot="hint">Followers</span>
      </div>
      <div mix={second} />
      <div data-slot="stack">
        <span>312</span>
        <span data-slot="hint">Following</span>
      </div>
    </div>
  )
}

export { Example }
