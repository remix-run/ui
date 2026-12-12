import type { Handle } from "@remix-run/component"
import { createButton } from "@ui-sdk/remix/button"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function Example(handle: Handle) {
  const save = createButton(handle, {
    action: () => wait(1500),
    pendingAnnouncement: "Saving",
  })

  return () => <button mix={save.mix.root()}>Save</button>
}

export { Example }
